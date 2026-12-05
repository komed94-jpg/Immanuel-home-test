"use client";

import { useEffect, useRef } from "react";

export function HomeScrollEffects() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const blocks = marker.current?.parentElement?.querySelectorAll("[data-home-reveal]");
    if (!blocks || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15 });
    blocks.forEach(block => observer.observe(block));
    return () => observer.disconnect();
  }, []);
  return <span ref={marker} hidden />;
}
