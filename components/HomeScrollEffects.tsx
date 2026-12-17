"use client";

import { useEffect, useRef } from "react";
import styles from "./HomeScrollEffects.module.css";

function bindVerse(brand: HTMLAnchorElement, verse: HTMLDialogElement, signal: AbortSignal) {
  const options = { signal };
  let timer = 0;
  let held = false;
  const cancel = () => window.clearTimeout(timer);
  const open = () => { if (!verse.open) verse.showModal(); };
  brand.title = "홈으로 · 길게 누르거나 스페이스 키로 말씀 보기";
  brand.classList.add(styles.trigger);
  brand.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancel();
    held = false;
    timer = window.setTimeout(() => {
      held = true;
      open();
    }, 800);
  }, options);
  for (const name of ["pointerup", "pointerleave", "pointercancel", "blur"]) {
    brand.addEventListener(name, cancel, options);
  }
  window.addEventListener("blur", cancel, options);
  window.addEventListener("scroll", cancel, { signal, passive: true });
  brand.addEventListener("contextmenu", event => {
    if (held || (event instanceof PointerEvent && event.pointerType === "touch")) event.preventDefault();
  }, options);
  brand.addEventListener("touchend", event => {
    if (held && event.cancelable) event.preventDefault();
  }, { signal, passive: false });
  brand.addEventListener("keydown", event => {
    if (event.key === " " && !event.repeat) {
      event.preventDefault();
      open();
    }
  }, options);
  brand.addEventListener("click", event => {
    if (held && event.detail) event.preventDefault();
    held = false;
  }, options);
  signal.addEventListener("abort", () => {
    cancel();
    brand.classList.remove(styles.trigger);
    brand.removeAttribute("title");
  });
}

export function HomeScrollEffects() {
  const hint = useRef<HTMLSpanElement>(null);
  const verse = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const tip = hint.current;
    const page = tip?.parentElement;
    if (!tip || !page) return;
    const controller = new AbortController();
    const { signal } = controller;
    const brand = document.querySelector<HTMLAnchorElement>('header a[aria-label="임마누엘교회 홈"]');
    if (brand && verse.current) bindVerse(brand, verse.current, signal);

    const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (entry.target instanceof HTMLLIElement) {
            entry.target.style.setProperty("--delay", `${Math.min(order++, 2) * 155}ms`);
          }
          entry.target.setAttribute("data-visible", "");
          observer?.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 }) : null;
    page.querySelectorAll("[data-home-reveal]").forEach(block => observer?.observe(block));

    const mouse = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const jump = page.querySelector<HTMLAnchorElement>("[data-way-jump]");
    const reset = () => {
      tip.hidden = true;
      jump?.style.removeProperty("--pull-x");
      jump?.style.removeProperty("--pull-y");
    };
    jump?.addEventListener("pointermove", event => {
      if (!mouse.matches || event.pointerType !== "mouse") return;
      const { width, height, left, top } = jump.getBoundingClientRect();
      jump.style.setProperty("--pull-x", `${(event.clientX - left - width / 2) * 22 / width}px`);
      jump.style.setProperty("--pull-y", `${(event.clientY - top - height / 2) * 12 / height}px`);
    }, { signal });
    jump?.addEventListener("pointerleave", reset, { signal });
    page.querySelectorAll<HTMLAnchorElement>("[data-way-card]").forEach(card => {
      card.addEventListener("pointermove", event => {
        if (!mouse.matches || event.pointerType !== "mouse") return;
        tip.hidden = false;
        tip.style.transform = `translate(${Math.min(innerWidth - 92, event.clientX + 16)}px, ${Math.min(innerHeight - 46, event.clientY + 16)}px)`;
      }, { signal });
      card.addEventListener("pointerleave", reset, { signal });
      card.addEventListener("pointerdown", reset, { signal });
    });
    window.addEventListener("scroll", reset, { signal, passive: true });
    window.addEventListener("blur", reset, { signal });
    window.addEventListener("pagehide", reset, { signal });
    mouse.addEventListener("change", reset, { signal });
    return () => {
      observer?.disconnect();
      controller.abort();
    };
  }, []);
  return (
    <>
      <span ref={hint} className={styles.hint} aria-hidden="true" hidden>읽기 →</span>
      <dialog ref={verse} className={styles.verse} aria-labelledby="home-verse" onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
      }}>
        <p id="home-verse">볼지어다 내가 세상 끝날까지 너희와 항상 함께 있으리라</p>
        <small>마태복음 28장 20절 중에서</small>
        <button type="button" onClick={() => verse.current?.close()}>닫기</button>
      </dialog>
    </>
  );
}
