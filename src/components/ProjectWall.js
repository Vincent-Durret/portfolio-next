"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import useScrollFrame from "./useScrollFrame";

// Vitesse de défilement de chaque colonne, relative au scroll.
const SPEEDS = [0.25, 0.5, 0.35, 0.12, 0.45, 0.2];

// Une colonne par vitesse, deux captures chacune pour qu'aucune ne soit trop courte.
// S'il manque des projets, on en reprend d'autres, décalés pour ne pas
// retrouver la même capture dans deux colonnes voisines.
const columns = SPEEDS.map((_, i) =>
  [i, i + SPEEDS.length].map((n) => {
    const repeated = n >= projects.length;
    return {
      project: projects[(repeated ? n + 3 : n) % projects.length],
      repeated,
    };
  })
);

const ProjectWall = () => {
  const wall = useRef(null);

  const update = useCallback(() => {
    const offset = Math.min(window.scrollY, window.innerHeight);
    Array.from(wall.current.children).forEach((column, i) => {
      const y = -offset * SPEEDS[i];
      column.style.transform = `translateY(${y}px)`;
    });
  }, []);
  useScrollFrame(update);

  return (
    <div
      ref={wall}
      className='wall grid h-[min(62vh,640px)] grid-cols-3 gap-[clamp(6px,1vw,16px)] overflow-hidden bg-[#e9e9e6] px-[clamp(6px,1vw,16px)] md:grid-cols-6'
    >
      {columns.map((column, i) => (
        <div
          key={i}
          style={{ "--i": i }}
          className={`wall-column h-max will-change-transform ${
            i > 2 ? "hidden md:block" : ""
          }`}
        >
          {column.map(({ project, repeated }, row) => (
            // Une capture répétée est ignorée au clavier et par les lecteurs d'écran.
            <a
              key={project.id}
              href={`#${project.id}`}
              className='mb-[clamp(6px,1vw,16px)] block'
              tabIndex={repeated ? -1 : undefined}
              aria-hidden={repeated ? true : undefined}
            >
              <Image
                src={project.image}
                alt={`Voir le projet ${project.name}`}
                sizes='(min-width: 768px) 17vw, 33vw'
                priority={row === 0}
                className='w-full'
              />
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ProjectWall;
