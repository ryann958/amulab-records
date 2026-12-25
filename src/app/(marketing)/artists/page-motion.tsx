"use client";

import { useEffect } from "react";

export default function ArtistPageMotion() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");

    const parallaxTargets =
      document.querySelectorAll<HTMLElement>("[data-parallax]");
    let parallaxFrame: number | null = null;

    const updateParallax = () => {
      if (parallaxFrame !== null) return;

      parallaxFrame = window.requestAnimationFrame(() => {
        parallaxFrame = null;
        const viewportCenter = window.innerHeight / 2;

        parallaxTargets.forEach((target) => {
          const image = target.querySelector<HTMLElement>(
            ".artist-media-card__image",
          );
          if (!image) return;

          const bounds = target.getBoundingClientRect();
          const distance =
            bounds.top + bounds.height / 2 - viewportCenter;
          const offset = Math.max(-18, Math.min(18, distance * -0.1));
          image.style.setProperty("--artist-parallax-y", `${offset}px`);
        });
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((target) => observer.observe(target));

    if (parallaxTargets.length > 0) {
      window.addEventListener("scroll", updateParallax, { passive: true });
      window.addEventListener("resize", updateParallax);
      updateParallax();
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      if (parallaxFrame !== null) {
        window.cancelAnimationFrame(parallaxFrame);
      }
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
