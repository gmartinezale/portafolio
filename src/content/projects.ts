import type { StaticImageData } from "next/image";

import cotizador1 from "@/assets/projects/cotizador/1.webp";
import cotizador2 from "@/assets/projects/cotizador/2.webp";
import cotizador3 from "@/assets/projects/cotizador/3.webp";
import cotizador4 from "@/assets/projects/cotizador/4.webp";
import cotizador5 from "@/assets/projects/cotizador/5.webp";
import dndSheets1 from "@/assets/projects/dnd-sheets/1.webp";
import dndSheets2 from "@/assets/projects/dnd-sheets/2.webp";
import dndSheets3 from "@/assets/projects/dnd-sheets/3.webp";
import dndSheets4 from "@/assets/projects/dnd-sheets/4.webp";
import dndSheets5 from "@/assets/projects/dnd-sheets/5.webp";
import rutas1 from "@/assets/projects/rutas/1.webp";
import rutas2 from "@/assets/projects/rutas/2.webp";
import rutas3 from "@/assets/projects/rutas/3.webp";
import rutas4 from "@/assets/projects/rutas/4.webp";
import rutas5 from "@/assets/projects/rutas/5.webp";

export type ProjectId = "dnd-sheets" | "cotizador" | "rutas" | "portafolio";

/**
 * Datos de cada proyecto que no dependen del idioma. Los textos (título,
 * descripción, fecha) viven en src/i18n/dictionaries bajo projects.items[id].
 */
export interface Project {
  id: ProjectId;
  stack: string[];
  /** Capturas en orden de galería. Vacío = proyecto sin galería ni portada. */
  images: StaticImageData[];
  /** Índice de la captura que se usa como portada. */
  cover?: number;
  /** Marco con el que se muestran las capturas. */
  frame?: "browser" | "phone";
  /** Fondo de la pantalla del teléfono (clase Tailwind literal) cuando la captura no la llena. */
  screenClassName?: string;
  /** La captura no trae barra de estado: se deja un margen arriba para la isla del teléfono. */
  insetTop?: boolean;
}

export const projects: Project[] = [
  {
    id: "dnd-sheets",
    stack: ["Expo", "React Native", "TypeScript", "SQLite"],
    images: [dndSheets1, dndSheets2, dndSheets3, dndSheets4, dndSheets5],
    cover: 0,
    frame: "phone",
    screenClassName: "bg-[#1A1510]",
  },
  {
    id: "cotizador",
    stack: ["Next.js", "Node.js", "MongoDB"],
    images: [cotizador1, cotizador2, cotizador3, cotizador4, cotizador5],
    cover: 2,
    frame: "browser",
  },
  {
    id: "rutas",
    stack: ["React", "Node.js", "MongoDB"],
    images: [rutas1, rutas2, rutas3, rutas4, rutas5],
    cover: 0,
    frame: "phone",
    screenClassName: "bg-white",
    insetTop: true,
  },
  {
    id: "portafolio",
    stack: ["Next.js", "React", "HeroUI", "Tailwind CSS"],
    images: [],
  },
];
