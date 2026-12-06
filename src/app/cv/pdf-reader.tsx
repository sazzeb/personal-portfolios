"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize, Minimize, ZoomIn, ZoomOut } from "lucide-react";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import type { PDFViewer } from "pdfjs-dist/web/pdf_viewer.mjs";
import "pdfjs-dist/web/pdf_viewer.css";
import styles from "./viewer.module.scss";

export function PdfReader() {
  const root = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const reader = useRef<PDFViewer | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(false);
  const [scale, setScale] = useState(1);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    function syncFullscreen() {
      setExpanded(document.fullscreenElement === root.current);
    }
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  async function toggleFullscreen() {
    if (document.fullscreenElement === root.current) {
      await document.exitFullscreen();
    } else if (expanded) {
      setExpanded(false);
    } else {
      try {
        await root.current!.requestFullscreen();
      } catch {
        // Some mobile browsers only support native fullscreen for video.
        setExpanded(true);
      }
    }
  }

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const controller = new AbortController();
    const { signal } = controller;
    let task: PDFDocumentLoadingTask | undefined;

    async function open(element: HTMLDivElement) {
      const pdfjs = await import("pdfjs-dist");
      const { EventBus, PDFViewer } =
        await import("pdfjs-dist/web/pdf_viewer.mjs");
      if (signal.aborted) return;
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();
      const response = await fetch("/api/cv", { method: "POST", signal });
      if (!response.ok) throw new Error("CV unavailable");
      const data = await response.arrayBuffer();
      if (signal.aborted) return;
      task = pdfjs.getDocument({ data });
      const document = await task.promise;
      if (signal.aborted) return;

      const eventBus = new EventBus();
      const options = { container: element, eventBus, abortSignal: signal };
      const viewer = new PDFViewer(options);
      reader.current = viewer;
      eventBus.on(
        "scalechanging",
        ({ scale }: { scale: number }) => setScale(scale),
        { signal },
      );
      const resize = new ResizeObserver(() => {
        if (viewer.currentScaleValue === "page-width")
          viewer.currentScaleValue = "page-width";
      });
      resize.observe(element);
      signal.addEventListener("abort", () => resize.disconnect(), {
        once: true,
      });
      eventBus.on(
        "pagesinit",
        () => {
          viewer.currentScaleValue = "page-width";
          setTotal(document.numPages);
        },
        { signal },
      );
      eventBus.on(
        "pagechanging",
        ({ pageNumber }: { pageNumber: number }) => setPage(pageNumber),
        { signal },
      );
      viewer.setDocument(document);
    }

    open(element).catch(() => {
      if (!signal.aborted) setError(true);
    });
    return () => {
      controller.abort();
      reader.current?.setDocument(null);
      reader.current = null;
      void task?.destroy();
    };
  }, []);

  function step(direction: number) {
    const viewer = reader.current;
    if (viewer)
      viewer.currentPageNumber = Math.max(
        1,
        Math.min(total, viewer.currentPageNumber + direction),
      );
  }

  function zoom(factor: number) {
    const viewer = reader.current;
    if (viewer)
      viewer.currentScale = Math.min(
        4,
        Math.max(0.25, viewer.currentScale * factor),
      );
  }

  return (
    <article
      ref={root}
      className={styles.viewer}
      data-expanded={expanded}
      aria-label="Eko Samuel’s CV"
      onKeyDown={(event) => {
        if (expanded && event.key === "Escape" && !document.fullscreenElement)
          setExpanded(false);
      }}
    >
      <div className={styles.toolbar}>
        <div className={styles.group}>
          <button type="button" disabled={page <= 1} onClick={() => step(-1)}>
            Previous page
          </button>
          <span aria-live="polite">
            {error
              ? "Unable to open the CV. Please reload to try again."
              : total
                ? `Page ${page} of ${total}`
                : "Opening CV…"}
          </span>
          <button
            type="button"
            disabled={page >= total}
            onClick={() => step(1)}
          >
            Next page
          </button>
        </div>
        <div className={styles.group}>
          <button
            type="button"
            aria-label="Zoom out"
            title="Zoom out"
            disabled={!total || scale <= 0.25}
            onClick={() => zoom(0.8)}
          >
            <ZoomOut />
          </button>
          <span aria-label="Zoom level">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            aria-label="Zoom in"
            title="Zoom in"
            disabled={!total || scale >= 4}
            onClick={() => zoom(1.25)}
          >
            <ZoomIn />
          </button>
          <button
            type="button"
            aria-label={expanded ? "Exit full screen" : "Enter full screen"}
            title={expanded ? "Exit full screen" : "Enter full screen"}
            onClick={toggleFullscreen}
          >
            {expanded ? <Minimize /> : <Maximize />}
          </button>
        </div>
      </div>
      <div className={styles.frame}>
        <div
          className={styles.scroll}
          ref={container}
          tabIndex={0}
          role="region"
          aria-label="PDF document"
        >
          <div className="pdfViewer" />
        </div>
      </div>
    </article>
  );
}
