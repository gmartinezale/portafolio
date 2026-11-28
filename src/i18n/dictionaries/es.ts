import type { Dictionary } from "../types";

export const es: Dictionary = {
  meta: {
    title: "Portafolio — Alexis González",
    description:
      "Desarrollador Full Stack con más de 15 años de experiencia en Next.js, Node.js, React Native, MongoDB, PostgreSQL, AWS y Python.",
    ogLocale: "es_CL",
  },
  languageSwitch: {
    navLabel: "Idioma",
    names: { es: "Español", en: "English" },
  },
  hero: {
    greeting: "Hola, soy",
    rolePrefix: "Desarrollador Full Stack con más de ",
    roleHighlight: "15 años de experiencia",
    roleSuffix: ". Especializado en Next.js, Node.js, React Native, MongoDB, PostgreSQL, AWS y Python.",
    photoAlt: "Alexis González",
    linkedinAriaLabel: "Perfil de LinkedIn",
  },
  experience: {
    title: "Experiencia Profesional",
    subtitle: "Historial de trabajo",
    items: [
      {
        id: "booz",
        title: "Full Stack Developer en Booz.cl",
        description:
          "Desarrollo soluciones tecnológicas para gestión interna de la empresa. Utilizando tecnologías modernas como Next.js, Node.js, MongoDB, AWS y Python.",
        date: "2018 – Presente",
      },
      {
        id: "hs-soluciones",
        title: "Desarrollador Full Stack en HS Soluciones",
        description:
          "Creación de software de rendimiento para la industria de call center. Utilizando tecnologías como JS, Node.js, MySQL, MongoDB.",
        date: "2017 – 2018",
      },
      {
        id: "optimiza",
        title: "Desarrollador Web en Optimiza Chile",
        description:
          "Desarrollo de aplicaciones web e integraciones con software de llamados como VICIDIAL y SOFTPHONE. Tecnologías: JS, PHP, MySQL.",
        date: "2016 – 2017",
      },
      {
        id: "autocastillo",
        title: "Desarrollador Interno para AutoCastillo",
        description:
          "Sistema de gestión de órdenes de trabajo para talleres de reparación vehicular. Tecnologías: JS, PHP, MySQL.",
        date: "2012 – 2016",
      },
      {
        id: "oxus",
        title: "Desarrollador Web en Oxus",
        description:
          "Desarrollo de aplicaciones web para clientes externos como Monticello y Copa Copec. Tecnologías: JS, PHP, MySQL.",
        date: "2010 – 2012",
      },
    ],
  },
  projects: {
    title: "Proyectos Propios",
    subtitle: "Proyectos personales y experimentales",
    openGallery: "Ver galería",
    stackLabel: "Tecnologías",
    coverLabel: "Abrir galería de {title}",
    items: {
      "dnd-sheets": {
        title: "DnD Sheets",
        description:
          "App móvil para iOS y Android que reemplaza la hoja de personaje de papel de D&D 5e: creación guiada, atributos, combate, conjuros y recursos a mano durante la partida, compendio SRD y personajes compartibles por código QR. Local-first: los personajes viven en el teléfono.",
        date: "2026",
      },
      cotizador: {
        title: "Sistema de Cotización",
        description:
          "Sistema de cotización a medida para una imprenta de artistas: arma cotizaciones con productos del catálogo, tipos de entrega y descuentos, y sigue cada orden de trabajo hasta su entrega.",
        date: "2024",
      },
      rutas: {
        title: "Sistema de Entrega de Pedidos",
        description:
          "Sistema de entrega de pedidos para empresa de despacho: los conductores ven su ruta del día, eligen el orden de los pedidos y registran cada entrega con fotos y comprobante firmado.",
        date: "2021",
      },
      portafolio: {
        title: "Portafolio Personal",
        description: "Este sitio: portafolio bilingüe (español e inglés) generado de forma estática.",
        date: "2026",
      },
    },
  },
  gallery: {
    dialogLabel: "Galería: {title}",
    heading: "{title} — Galería",
    close: "Cerrar galería",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    goTo: "Ir a imagen {n}",
    imageAlt: "{title} — imagen {n} de {total}",
  },
  tech: {
    title: "Tecnologías que uso",
    subtitle: "Stack de desarrollo actual",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
};
