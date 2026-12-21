# Changelog

Cambios relevantes de este proyecto, del más reciente al más antiguo.

## Sin publicar

### Corregido
- El filtro de privacidad ya elimina el nombre, los identificadores de perfil y las fotos que
  devolvían `get_activity` y `get_profile_settings`.

### Añadido
- Primeras pruebas automáticas (`npm test`), centradas en el filtro de privacidad.
- Bloque `previews` vacío en `wrangler.jsonc`, para que Cloudflare pueda compilar las ramas sin
  darles acceso a los datos ni a las claves de producción.

### Seguridad
- Actualizadas las herramientas de desarrollo con avisos de `npm audit` (`cross-spawn`, `ws`,
  `miniflare` y `wrangler`). El código que se publica en Cloudflare no cambia.
