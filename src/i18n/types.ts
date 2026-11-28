import type { ProjectId } from "@/content/projects";
import type { Locale } from "./config";

export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  date: string;
}

export interface ProjectCopy {
  title: string;
  description: string;
  date: string;
}

/** Textos de la galería. Admiten los marcadores {title}, {n} y {total}. */
export interface GalleryLabels {
  dialogLabel: string;
  heading: string;
  close: string;
  previous: string;
  next: string;
  goTo: string;
  imageAlt: string;
}

export interface Dictionary {
  meta: { title: string; description: string; ogLocale: string };
  languageSwitch: { navLabel: string; names: Record<Locale, string> };
  hero: {
    greeting: string;
    rolePrefix: string;
    roleHighlight: string;
    roleSuffix: string;
    photoAlt: string;
    linkedinAriaLabel: string;
  };
  experience: { title: string; subtitle: string; items: ExperienceItem[] };
  projects: {
    title: string;
    subtitle: string;
    openGallery: string;
    /** aria-label de la lista de tecnologías de cada proyecto. */
    stackLabel: string;
    /** aria-label de la portada clicable. Admite {title}. */
    coverLabel: string;
    items: Record<ProjectId, ProjectCopy>;
  };
  gallery: GalleryLabels;
  tech: { title: string; subtitle: string };
  footer: { rights: string };
}
