@AGENTS.md

## Notas para Claude Code

- Las skills de `.agents/skills/` no se cargan solas en Claude Code (que busca en `.claude/skills/`): leer el `SKILL.md` a mano cuando aplique.
- Después de un cambio visual, levantar `pnpm dev` y revisar la página en el navegador en `/` y `/en` (escritorio y móvil, 375 px), incluida la consola por errores de CSP o de hidratación.
- Cerrar cada cambio con `pnpm lint` y `pnpm build` en verde.
