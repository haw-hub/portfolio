"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".section-heading > *",
  ".about > *",
  ".process > *",
  ".why > *",
  ".contact > *",
  ".testimonials > *",
  ".service",
  ".project",
  ".skill-grid article",
  ".why-grid article",
  ".process li",
  ".footer > *",
];

export function ScrollAnimations() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero");
    root.classList.add("motion-ready");
    const introFrame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => root.classList.add("hero-entered"));
    });

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelectors.join(",")),
    );

    elements.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: "-4% 0px -8%" },
    );

    elements.forEach((element) => observer.observe(element));

    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      const y = window.scrollY;
      root.style.setProperty("--page-scroll", `${y}px`);

      if (hero) {
        const exitStart = 36;
        const exitDistance = Math.max(hero.offsetHeight * 0.72, 520);
        const progress = Math.min(1, Math.max(0, (y - exitStart) / exitDistance));
        hero.style.setProperty("--hero-opacity", String(1 - progress * 0.62));
        hero.style.setProperty("--hero-blur", `${progress * 2.4}px`);
        hero.style.setProperty("--hero-exit-y", `${progress * -30}px`);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(introFrame);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("motion-ready", "hero-entered");
      root.style.removeProperty("--page-scroll");
      hero?.style.removeProperty("--hero-opacity");
      hero?.style.removeProperty("--hero-blur");
      hero?.style.removeProperty("--hero-exit-y");
      elements.forEach((element) => {
        element.classList.remove("scroll-reveal", "is-visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
