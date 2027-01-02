# Olimpia Docs

Documentación de [Olimpia](https://olimpia.dev), publicada en [docs.olimpia.dev](https://docs.olimpia.dev). Hecha con [Blume](https://useblume.dev).

## Desarrollo

```bash
bun install
bun run dev --host 127.0.0.1
```

El sitio queda en http://localhost:4321. Antes de desplegar:

```bash
bunx blume build --isolated
bunx blume validate
```

## Estructura

| Ruta | Qué hay |
| --- | --- |
| `docs/` | Contenido en español. Cada carpeta es un grupo del menú, ordenado por su `meta.ts`. |
| `docs/en/` | Lo mismo en inglés, con los mismos nombres de archivo. |
| `components/Home.astro` | Portada: el faro de olimpia.dev y el índice, que sale del menú. |
| `components/Header.astro`, `components/Footer.astro` | El encabezado y el pie de olimpia.dev: mismo menú, botones y columna de 1264 px. |
| `components/site.ts` | Textos y enlaces del menú y del pie, en español e inglés. Son los de `apps/web/messages` y `landing/links.ts` de `olimpia-cloud`. |
| `code-theme.ts` | Colores del código, sobre Noche. |
| `blume.config.ts` | Configuración y redirecciones de las rutas viejas. |
| `theme.css` | Paleta y tipografías de olimpia.dev. |
| `public/faro.webp`, `public/newsreader.woff2`, `public/cielo-faro.webp`, `public/logo.svg` | Copias de `olimpia-cloud/apps/web/public`; el logo sale de `components/logo.tsx`. |

El build genera `llms.txt`, `llms-full.txt` y el Markdown de cada página (`/<ruta>.md`).

## Deploy

Un push no despliega. El sitio es la app `docs` del proyecto `olimpia-internal` en Olimpia, construida con el `Dockerfile`. Para publicar, sube la carpeta a esa app: "despliega esta carpeta en la app docs de olimpia-internal".
