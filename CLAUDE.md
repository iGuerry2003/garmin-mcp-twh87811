# Instrucciones para Claude Code

Servidor MCP en Cloudflare Workers que da acceso de solo lectura a los datos de Garmin de su dueño.
Basado en https://github.com/yershalom/claude-garmin-mcp (licencia MIT: conservar `LICENSE` y la autoría).

## Comandos
- `npm ci` instala las dependencias.
- `npm test` ejecuta las pruebas.
- `npm run typecheck` comprueba los tipos.
- `npm run dev` arranca el servidor en local (necesita `.dev.vars`).

## Mapa del código
- `src/index.ts` entrada y permisos. `src/auth.ts` inicio de sesión con GitHub.
- `src/mcp.ts` herramientas. `src/garmin.ts` llamadas a Garmin.
- `src/ranges.ts` división de periodos en tramos de 28 días. `src/scrub.ts` filtro de privacidad.

## Reglas
- Responder en español y explicar qué se hace, por qué y cómo funciona.
- Trabajar en una rama y abrir una pull request. No escribir directamente en `main`.
- Pasar `npm test` y `npm run typecheck` antes de proponer integrar.
- No publicar (`npm run deploy`, `wrangler secret put`) ni integrar en `main` sin aprobación:
  un cambio en `main` puede publicarse automáticamente.
- El repositorio es público: nunca incluir claves ni datos reales de Garmin, tampoco en las pruebas.
- Las pull requests van contra este repositorio, no contra el original.
