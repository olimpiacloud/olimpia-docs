# Olimpia Docs

- Sitio de documentación con Blume. Estructura y deploy: `README.md`. Usar las skills `blume`, `astro-developer` y `copywriting`.
- Package manager: bun. Nunca npm, pnpm ni yarn; para comandos puntuales, `bunx`.
- Cada página existe en español (`docs/`) y en inglés (`docs/en/`), con el mismo nombre de archivo. Un cambio va en las dos. El español va con trato de tú ("elige", "tu cuenta"), serio, sin voseo ni coloquialismos. El inglés, con el mismo tono.
- La identidad está en `DESIGN.md` de `olimpia-cloud`: el faro solo en la portada, Newsreader en los títulos, Hanken Grotesk en el resto, azul `#062eb3` sobre crema.
- Las docs se ven como las páginas de olimpia.dev (pedido del 2026-12-24): mismo encabezado y pie (`components/Header.astro`, `Footer.astro`, textos en `site.ts`), columna de 1264 px, títulos finos, tablas sin caja y código sobre Noche. Si cambia el menú o el pie de la web, cambian acá también. La portada usa `PageLayout`, que no acepta otro encabezado: el suyo queda oculto y `Home.astro` dibuja el nuevo.
- Minimalismo: una página responde qué es, cómo se usa y cuáles son los límites. Sin tarjetas, íconos ni imágenes en las páginas. Antes de crear una página, ver si entra en una que ya existe.
- Los nombres de botones y pestañas son los de la consola (`apps/web/messages` de `olimpia-cloud`), en negrita.
- La fuente de verdad del producto es el repo `olimpia-cloud` y la skill `olimpiacloud/olimpia-skills`. No documentar nada que no exista ahí; lo que todavía no está habilitado va en `docs/(mas)/proximamente.mdx`.
- Nunca publicar IPs, proveedores ni detalles internos de la infraestructura.
- Al mover o borrar una página, sumar la ruta vieja a `moved` en `blume.config.ts`.
- Frontmatter: si un `description` lleva `: `, va entre comillas.
- Validar con `bunx blume build --isolated` y `bunx blume validate`.
