import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Portfolio — Alexis González",
    description:
      "Full Stack Developer with over 15 years of experience in Next.js, Node.js, React Native, MongoDB, PostgreSQL, AWS and Python.",
    ogLocale: "en_US",
  },
  languageSwitch: {
    navLabel: "Language",
    names: { es: "Español", en: "English" },
  },
  hero: {
    greeting: "Hi, I'm",
    rolePrefix: "Full Stack Developer with over ",
    roleHighlight: "15 years of experience",
    roleSuffix: ". Specialized in Next.js, Node.js, React Native, MongoDB, PostgreSQL, AWS and Python.",
    photoAlt: "Alexis González",
    linkedinAriaLabel: "LinkedIn profile",
  },
  experience: {
    title: "Professional Experience",
    subtitle: "Work history",
    items: [
      {
        id: "booz",
        title: "Full Stack Developer at Booz.cl",
        description:
          "I build technology solutions for the company's internal operations, using modern technologies such as Next.js, Node.js, MongoDB, AWS and Python.",
        date: "2018 – Present",
      },
      {
        id: "hs-soluciones",
        title: "Full Stack Developer at HS Soluciones",
        description:
          "Built performance software for the call center industry, using technologies such as JS, Node.js, MySQL and MongoDB.",
        date: "2017 – 2018",
      },
      {
        id: "optimiza",
        title: "Web Developer at Optimiza Chile",
        description:
          "Developed web applications and integrations with call center software such as VICIDIAL and SOFTPHONE. Technologies: JS, PHP, MySQL.",
        date: "2016 – 2017",
      },
      {
        id: "autocastillo",
        title: "In-house Developer for AutoCastillo",
        description: "Work order management system for vehicle repair shops. Technologies: JS, PHP, MySQL.",
        date: "2012 – 2016",
      },
      {
        id: "oxus",
        title: "Web Developer at Oxus",
        description:
          "Developed web applications for external clients such as Monticello and Copa Copec. Technologies: JS, PHP, MySQL.",
        date: "2010 – 2012",
      },
    ],
  },
  projects: {
    title: "Side Projects",
    subtitle: "Personal and experimental projects",
    openGallery: "View gallery",
    stackLabel: "Technologies",
    coverLabel: "Open the {title} gallery",
    items: {
      "dnd-sheets": {
        title: "DnD Sheets",
        description:
          "iOS and Android app that replaces the paper D&D 5e character sheet: guided creation, plus abilities, combat, spells and resources at hand during the game, an SRD compendium and characters shareable by QR code. Local-first: characters live on the phone.",
        date: "2026",
      },
      cotizador: {
        title: "Quoting System",
        description:
          "Custom quoting system for an artists' print shop: it builds quotes from catalog products, delivery options and discounts, and tracks each work order through delivery.",
        date: "2024",
      },
      rutas: {
        title: "Order Delivery System",
        description:
          "Order delivery system for a dispatch company: drivers see their route for the day, choose the order of their stops and record each delivery with photos and a signed receipt.",
        date: "2021",
      },
      portafolio: {
        title: "Personal Portfolio",
        description: "This site: a bilingual (Spanish and English), statically generated portfolio.",
        date: "2026",
      },
    },
  },
  gallery: {
    dialogLabel: "Gallery: {title}",
    heading: "{title} — Gallery",
    close: "Close gallery",
    previous: "Previous image",
    next: "Next image",
    goTo: "Go to image {n}",
    imageAlt: "{title} — image {n} of {total}",
  },
  tech: {
    title: "Technologies I use",
    subtitle: "Current development stack",
  },
  footer: {
    rights: "All rights reserved.",
  },
};
