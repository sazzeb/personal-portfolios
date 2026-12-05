"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AiProjectImage } from "@/data/ai-case-studies";
import styles from "./ai-result-banner.module.scss";

interface AiResultBannerProps {
  title: string;
  images: readonly AiProjectImage[];
}

export function AiResultBanner({ title, images }: AiResultBannerProps) {
  const [slide, setSlide] = useState({ index: 0, direction: 0 });
  const [playback, setPlayback] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const playing = playback ?? !reducedMotion;
  const autoAdvance = playing && (playback === true || (!hovered && !focused));
  const count = images.length;
  const activeImage = images[slide.index];

  const step = useCallback(
    (direction: 1 | -1) => {
      setSlide(({ index }) => ({
        index: (index + direction + count) % count,
        direction,
      }));
    },
    [count],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAdvance || !visible || count < 2) return;
    const timer = window.setTimeout(() => step(1), 6000);
    return () => window.clearTimeout(timer);
  }, [slide.index, autoAdvance, visible, count, step]);

  function navigate(direction: 1 | -1) {
    setPlayback(false);
    step(direction);
  }

  if (!activeImage) return null;

  return (
    <section
      ref={root}
      className={styles.banner}
      aria-label={`${title} result gallery`}
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (
          count > 1 &&
          (event.key === "ArrowRight" || event.key === "ArrowLeft")
        ) {
          event.preventDefault();
          navigate(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className={styles.topline}>
        <span>Project evidence</span>
        <span>
          {String(slide.index + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </span>
      </div>
      <a
        className={styles.stage}
        href={`/images/project/ai-results/${activeImage.file}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full-size image: ${activeImage.caption} (opens in a new tab)`}
        data-direction={slide.direction}
      >
        {images.map((image, index) => (
          <Image
            key={image.file}
            className={styles.frame}
            data-active={index === slide.index}
            aria-hidden={index !== slide.index}
            src={`/images/project/ai-results/${image.file}`}
            alt={image.caption}
            width={image.width}
            height={image.height}
            unoptimized
            loading="eager"
          />
        ))}
      </a>
      <div className={styles.footer}>
        {count > 1 && (
          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Previous result"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label={
                playing ? "Pause result gallery" : "Play result gallery"
              }
              onClick={() => setPlayback(!playing)}
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button
              type="button"
              aria-label="Next result"
              onClick={() => navigate(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        )}
        <p aria-live={autoAdvance ? "off" : "polite"}>{activeImage.caption}</p>
      </div>
    </section>
  );
}
