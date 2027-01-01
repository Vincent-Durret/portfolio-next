"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import useScrollFrame from "./useScrollFrame";

// Fenêtre fixe dans laquelle la capture pleine page défile avec le scroll.
const ProjectScreen = ({ image, name }) => {
  const screen = useRef(null);

  const update = useCallback(() => {
    const { top, bottom, height } = screen.current.getBoundingClientRect();
    const viewport = window.innerHeight;
    if (bottom < 0 || top > viewport) return;

    // 0 tant que le haut de la fenêtre est sous 35 % de l'écran, 1 quand il en est bien sorti.
    const progress = (viewport * 0.35 - top) / (viewport * 0.6);
    const clamped = Math.min(1, Math.max(0, progress));
    const img = screen.current.firstElementChild;
    const distance = Math.max(0, img.offsetHeight - height);
    img.style.transform = `translateY(${-clamped * distance}px)`;
  }, []);
  useScrollFrame(update);

  return (
    <div
      ref={screen}
      className='enter-screen h-[56vh] overflow-hidden rounded-[10px] shadow-[0_24px_60px_rgba(0,0,0,0.27)] md:h-[min(70vh,620px)]'
    >
      <Image
        src={image}
        alt={`Capture de ${name}`}
        sizes='(min-width: 768px) 56vw, 90vw'
        className='w-full will-change-transform'
      />
    </div>
  );
};

export default ProjectScreen;
