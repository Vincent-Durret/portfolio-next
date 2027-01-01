"use client";

import { useEffect } from "react";

// Appelle `update` au plus une fois par image pendant le scroll.
// Ne fait rien si le visiteur a demandé moins d'animations.
// `update` doit être stable (useCallback).
export default function useScrollFrame(update) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [update]);
}
