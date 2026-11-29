# AGENTS.md — Portafolio Alexis González

Portafolio personal de una sola página, **bilingüe** (español por defecto en `/`, inglés en `/en`), generado como sitio **estático**. No tiene backend, base de datos, API routes ni variables de entorno. Repo: `github.com/gmartinezale/portafolio`, rama `main`.

## Stack (versiones instaladas)

- **Next.js 16.4** (App Router, Turbopack) + **React 19.3** + **TypeScript 5.9** (`strict`)
- **Tailwind CSS 4.3** — configuración CSS-first, sin `tailwind.config.*`
- **HeroUI v3.2** (`@heroui/react`) — hoy sólo se usa `Tooltip`. `@react-aria/ssr` y `@react-aria/utils` están como dependencias directas sólo para cumplir los peers de HeroUI.
- **react-icons** (`si`, `fa`, `hi`)
- Gestor de paquetes: **pnpm 10.11** (fijado en `packageManager`). No usar npm ni yarn.
- **Node 26** en Vercel, fijado con `engines.node: "26.x"` en `package.json`, que manda sobre la versión de Project Settings (Vercel ya no acepta 20.x; hoy ofrece 22.x, 24.x y 26.x). En local funciona con Node 22 o superior, pero con una versión menor a 26 pnpm muestra el aviso `Unsupported engine`; con `nvm install 26` desaparece.

Se quedan a propósito en su versión mayor actual: **ESLint 9** (los plugins de `eslint-config-next` aún no declaran soporte para ESLint 10) y **TypeScript 5** (TS 7 es el compilador nativo nuevo; no está probado con el chequeo de tipos de Next).

## Comandos

```bash
pnpm install
pnpm dev            # http://localhost:3000 (español) y /en
pnpm lint           # eslint . (flat config en eslint.config.mjs)
pnpm build          # build de producción + chequeo de TypeScript
pnpm start          # sirve el build (necesario para probar rewrites/redirects tal cual)
pnpm audit          # pnpm audit --audit-level=moderate
```

No hay tests. Un cambio está listo con `pnpm lint` y `pnpm build` en verde y la página revisada en el navegador en los dos idiomas.

Si `pnpm build` falla con errores en `.next/dev/types/validator.ts` que mencionan archivos que ya no existen, son tipos viejos de un `next dev` anterior: borrar `.next/dev` y volver a compilar.

## Estructura

```
src/
  app/
    [lang]/layout.tsx    # root layout: <html lang={lang} class="dark">, fuentes, footer
    [lang]/page.tsx      # home + generateMetadata (canonical y hreflang es/en/x-default)
    global-not-found.tsx # 404 de rutas que no calzan (experimental.globalNotFound)
    fonts.ts             # Geist local (lo usan el layout y el 404)
    globals.css          # @import tailwindcss + @heroui/react/styles, tokens en @theme
    favicon.ico
  i18n/
    config.ts            # locales ["es","en"], defaultLocale, hasLocale, homePath
    types.ts             # interfaz Dictionary: forma de todos los textos
    dictionaries/es.ts   # textos en español
    dictionaries/en.ts   # textos en inglés
    format.ts            # fill(): reemplaza {title}, {n}, {total}
    index.ts             # getDictionary(locale)
  content/
    projects.ts          # datos de proyectos que no dependen del idioma
  assets/projects/<id>/  # capturas WebP (import estático: tamaño y blur automáticos)
  components/
    LanguageSwitch.tsx   # selector ES/EN
    Hero.tsx             # foto, saludo, bio, LinkedIn
    Experience.tsx       # línea de tiempo laboral
    Projects.tsx         # tarjetas de proyecto con portada
    DeviceScreen.tsx     # marco de navegador o de teléfono para una captura
    GalleryTrigger.tsx   # 'use client': botón + modal de galería
    TechIcon.tsx         # grilla de tecnologías con tooltip (HeroUI)
public/images/perfil.jpeg
```

## Idiomas y rutas

- Toda la app vive bajo `app/[lang]` con `generateStaticParams` (`es`, `en`) y `dynamicParams = false`.
- `next.config.mjs` hace **rewrite `/` → `/es`** (el español se sirve en `/` sin redirección visible) y **redirect permanente `/es` → `/`**. El inglés queda en `/en`. Usar siempre `homePath(locale)` para armar links.
- Nunca escribir texto visible directo en un componente: va en `src/i18n/dictionaries/{es,en}.ts`. `Dictionary` (en `types.ts`) obliga a que los dos idiomas tengan las mismas claves, así que un texto que falte en uno rompe el build.
- Textos con variables usan marcadores `{title}`, `{n}`, `{total}` y se completan con `fill()`.
- Agregar un idioma: sumarlo a `locales`, crear su diccionario, registrarlo en `i18n/index.ts` y agregar su nombre en `languageSwitch.names` de cada diccionario.

## Dónde se edita el contenido

| Qué cambiar | Dónde |
|---|---|
| Bio, años de experiencia, stack del saludo | `hero` y `meta` en **los dos** diccionarios |
| URL de LinkedIn | `src/components/Hero.tsx` |
| Experiencia laboral | `experience.items` en los dos diccionarios |
| Proyectos: textos | `projects.items[id]` en los dos diccionarios |
| Proyectos: capturas, portada, marco, stack | `src/content/projects.ts` |
| Tecnologías (ícono, nombre, color) | array `techs` en `src/components/TechIcon.tsx` |
| Título y descripción SEO | `meta` en los dos diccionarios |

- La cifra de años de experiencia (hoy "más de 15" / "over 15") aparece en `hero.roleHighlight` y en `meta.description` de cada idioma: mantenerlas iguales.
- Los arrays van del más reciente al más antiguo; cada ítem necesita un `id` único.
- El año del footer sale de `new Date()` **en el build**: se actualiza solo con cada deploy.

### Agregar o cambiar un proyecto

1. Sumar el id a `ProjectId` y el objeto a `projects` en `src/content/projects.ts` (`stack`, `images`, `cover`, `frame`).
2. Agregar `projects.items[id]` (`title`, `description`, `date`) en `es.ts` y `en.ts`.
3. Capturas en `src/assets/projects/<id>/1.webp…`, importadas en `projects.ts`. Sin imágenes no hay portada ni galería.
4. `frame: "browser"` para web (la portada recorta a 4:3 desde arriba a la izquierda) o `"phone"` para móvil (pantalla 9:19,5). En teléfono: `screenClassName` pinta el fondo cuando la captura no llena la pantalla (clase Tailwind **literal**, p. ej. `"bg-white"`), e `insetTop: true` deja margen para la isla cuando la captura no trae barra de estado.

### Capturas

- **Nunca publicar datos reales de clientes**: nombres, direcciones, teléfonos, RUT o correos se difuminan antes de subir la imagen. Tampoco deben verse herramientas de desarrollo (el botón "N" de Next, barras de devtools).
- Formato WebP. Móvil a ~600 px de ancho; escritorio al tamaño original o ~1900 px.
- Para procesarlas se puede usar el `sharp` que ya trae Next (`node_modules/.pnpm/sharp@*/node_modules/sharp`) desde un script fuera del repo.
- Las de DnD Sheets salen del simulador de iOS en modo oscuro, con la barra de estado limpia (`xcrun simctl status_bar <udid> override --time 9:41 …` y después `clear`).

## Convenciones

- **Server Components por defecto**. Sólo `GalleryTrigger.tsx` es `'use client'`. No agregar `'use client'` si no hay estado, efectos o handlers.
- **Tailwind v4**: los tokens del tema viven en `@theme` dentro de `globals.css`. Preferir los nombres de v4 (`bg-linear-to-r` en vez de `bg-gradient-to-r`).
- **Tema**: sólo oscuro, forzado con `className="dark"` en `<html>`. Fondo `#080b12`, superficies `gray-800/30–50` y `gray-900`, bordes `gray-700/40–60`, acento azul/cian (`blue-400`, `cyan-400`), esquinas `rounded-2xl`/`rounded-xl`, transiciones `duration-200`. Seguir este lenguaje visual en lo nuevo.
- **HeroUI v3** usa componentes compuestos (`<Tooltip><Tooltip.Trigger/><Tooltip.Content/></Tooltip>`), no la API de v2.
- Imágenes siempre con `next/image` y `alt` traducido. Alias de imports: `@/*` → `src/*`.
- Accesibilidad: la galería es un `role="dialog"` que recibe el foco en "cerrar", se cierra con Escape, se navega con flechas y devuelve el foco al botón que la abrió. Mantenerlo así si se toca.
- Commits estilo Conventional Commits (`feat:`, `fix:`, `build:`).

## Cuidado con

- **CSP estricta** en `next.config.mjs` (`default-src 'self'`, `img-src 'self' data: blob:`, `connect-src 'self'`, `frame-ancestors 'none'`). Cualquier recurso externo — imágenes remotas, Google Fonts, analytics, iframes de YouTube, formularios a otro dominio — queda bloqueado. Para agregarlo hay que ampliar la directiva que corresponda, y para imágenes remotas con `next/image` además `images.remotePatterns`. Revisar la consola del navegador por errores de CSP.
- Rewrites, redirects y headers de `next.config.mjs` **no funcionan con `output: "export"`**: el sitio necesita un hosting que corra Next (Vercel o `next start`).
- No hay `metadataBase`: canonical y hreflang se resuelven contra la URL del deploy (en Vercel, automática). Si se agrega un dominio propio u Open Graph con imagen, definir `metadataBase` en el layout.
- `README.md` es el de `create-next-app`; no describe el proyecto.
- `.vscode/launch.json` apunta a `localhost:8080`, pero `pnpm dev` corre en el 3000.
- `next-env.d.ts`, `.next/` y `.agents/` están en `.gitignore`.
- `pnpm audit` deja una alerta moderada de `minimatch` que viene por `eslint-config-next` → `typescript-eslint`. Es sólo de las herramientas de lint, no llega al sitio, y se va cuando ese paquete suba su dependencia.

## Skills locales

`.agents/skills/` (ignorado por git) trae guías que conviene leer antes de cada tipo de cambio: `frontend-design`, `polish`, `typeset`, `colorize`, `arrange`, `animate` (diseño); `next-best-practices`, `next-cache-components`, `next-upgrade` (Next.js); `tailwind-css-patterns`; `accessibility`; `seo`; `security-review`; `react-doctor`; `critique` y `audit` (revisión). Abrir el `SKILL.md` correspondiente cuando el cambio caiga en su tema.
