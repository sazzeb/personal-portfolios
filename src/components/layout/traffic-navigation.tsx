"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function report(path: string) {
  void fetch("/api/traffic", {
    method: "POST",
    headers: { "X-Visited-Path": path },
    credentials: "same-origin",
    keepalive: true,
  }).catch(() => {});
}

export function TrafficNavigation() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    // The proxy already recorded the initial document, even without JavaScript.
    if (previous.current !== pathname) report(pathname);
    previous.current = pathname;
    function restored(event: PageTransitionEvent) {
      if (event.persisted) report(window.location.pathname);
    }
    window.addEventListener("pageshow", restored);
    return () => window.removeEventListener("pageshow", restored);
  }, [pathname]);
  return null;
}
