"use client";

import { useEffect } from "react";

// Anime les blocs [data-reveal] quand ils entrent à l'écran.
// Seuls les blocs encore sous l'écran sont masqués, et uniquement par ce script :
// sans JavaScript ou avec « animations réduites », tout reste visible.
const RevealOnScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.remove("is-waiting");
          observer.unobserve(target);
        }),
      { rootMargin: "0px 0px -15% 0px" }
    );

    const blocks = document.querySelectorAll("[data-reveal]");
    blocks.forEach((block) => {
      if (block.getBoundingClientRect().top < window.innerHeight) return;
      block.classList.add("is-waiting");
      observer.observe(block);
    });

    return () => {
      observer.disconnect();
      blocks.forEach((block) => block.classList.remove("is-waiting"));
    };
  }, []);

  return null;
};

export default RevealOnScroll;
