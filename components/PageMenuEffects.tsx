"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./PageMenuEffects.module.css";

export function PageMenuEffects() {
  const marker = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const main = marker.current?.parentElement;
    if (!main || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }, index) => {
        if (target instanceof HTMLElement) {
          target.style.setProperty("--entry-delay", `${Math.min(index, 5) * 70}ms`);
          target.classList.add(styles.enter);
        }
        observer.unobserve(target);
      });
    }, { threshold: .15 });
    const targets = main.querySelectorAll<HTMLElement>(
      'nav a[href], a.primary-link, .service-icon, a:has(> svg[aria-hidden="true"])'
    );
    targets.forEach(el => {
      if (!el.closest("[data-home-reveal]") && !el.parentElement?.closest("nav a, a.primary-link")) observer.observe(el);
    });
    return () => {
      observer.disconnect();
      targets.forEach(el => {
        el.classList.remove(styles.enter);
        el.style.removeProperty("--entry-delay");
      });
    };
  }, [pathname]);
  return <span hidden ref={marker} />;
}
