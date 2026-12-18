import { defineConfig } from "blume";

const moved = [
  ["/conceptos", "/introduccion"],
  ["/plataforma/buenos-aires", "/plataforma"],
  ["/plataforma/red-interna", "/plataforma#red-privada", "/plataforma#private-network"],
  ["/plataforma/seguridad", "/plataforma"],
  ["/apps/docker", "/apps#imagen-de-docker", "/apps#docker-image"],
  ["/apps/ci-propio", "/apps/subir-codigo#desde-tu-ci", "/apps/subir-codigo#from-your-ci"],
  ["/cdn", "/apps/cdn"],
  ["/postgres/explorador", "/postgres#ver-los-datos", "/postgres#browse-the-data"],
  ["/postgres/logs-y-metricas", "/postgres#logs-y-métricas", "/postgres#logs-and-metrics"],
  ["/redis/conexion", "/redis#desde-afuera", "/redis#from-outside"],
  ["/buckets/credenciales", "/buckets#credenciales", "/buckets#credentials"],
  ["/buckets/acceso-publico", "/buckets#acceso-público", "/buckets#public-access"],
  ["/email/enviar", "/email#enviar", "/email#send"],
  ["/mysql", "/proximamente"],
  ["/cuenta/ambientes", "/cuenta/proyectos#ambientes", "/cuenta/proyectos#environments"],
  ["/cuenta/tokens", "/cuenta/api"],
  ["/agentes/conectar", "/agentes"],
  ["/agentes/prompts", "/agentes/flujos"],
  ["/agentes/skill", "/agentes#skill"],
  ["/agentes/ci-y-tokens", "/agentes#ci-y-tokens"],
  ["/agentes/docs-para-agentes", "/agentes#docs-para-agentes"],
  ["/productos", "/apps/builds#acropolis"],
  ["/productos/acropolis", "/apps/builds#acropolis"],
  ["/productos/agora", "/introduccion"],
  ["/proximamente/cdn", "/apps/cdn"],
  ["/proximamente/equipos", "/cuenta"],
  ["/proximamente/facturacion", "/cuenta/facturacion"],
  ["/proximamente/regiones", "/proximamente"],
  ["/proximamente/replicas", "/proximamente"],
  ["/proximamente/stream", "/proximamente"],
];

export default defineConfig({
  title: "Olimpia Docs",
  description: "Cómo ejecutar tus apps, tus bases de datos y tus archivos en Olimpia, desde la consola o con tu agente.",
  logo: { image: "/logo.svg", text: "Olimpia", href: "/" },
  i18n: {
    defaultLocale: "es",
    locales: [
      { code: "es", label: "Español" },
      { code: "en", label: "English" },
    ],
    routeByBrowserLanguage: true,
  },
  theme: {
    accent: { light: "#1d63d8", dark: "#6aa8ff" },
    background: { light: "#ffffff", dark: "#0c0f16" },
    radius: "none",
    mode: "system",
    fonts: {
      display: {
        name: "Geist Pixel",
        fallback: "mono",
        variants: [{ src: "public/fonts/geist-pixel-square.woff2", weight: 400, style: "normal" }],
      },
      body: "geist",
      mono: "geist-mono",
    },
  },
  navigation: {
    cta: { href: "https://olimpia.dev/dashboard", label: { en: "Console", es: "Consola" } },
    repo: false,
  },
  ai: { openInChat: false },
  feedback: false,
  markdown: { code: { theme: { light: "github-light", dark: "vesper" } } },
  footer: {
    links: [
      { label: "olimpia.dev", href: "https://olimpia.dev" },
      { label: "GitHub", href: "https://github.com/olimpiacloud" },
      { label: "hola@olimpia.dev", href: "mailto:hola@olimpia.dev" },
    ],
  },
  seo: {
    organization: {
      name: "Olimpia Cloud",
      email: "hola@olimpia.dev",
      logo: "/logo.svg",
      sameAs: ["https://olimpia.dev", "https://github.com/olimpiacloud"],
    },
    jsonLd: { organizationId: "https://olimpia.dev/#organization" },
    og: { logo: "/logo.svg", palette: { background: "#ffffff", foreground: "#0e1726", accent: "#1d63d8" } },
  },
  deployment: { site: "https://docs.olimpia.dev" },
  redirects: moved.flatMap(([from, es, en = es]) => [
    { from, to: es },
    { from: `/en${from}`, to: `/en${en}` },
  ]),
  agents: {
    llmsTxt: {
      details:
        "Olimpia es una plataforma cloud alojada en Buenos Aires: hosting de apps (desde GitHub, una carpeta local, una imagen de Docker o un template), Postgres 18 y Redis 8 administrados, buckets compatibles con S3 y email transaccional, agrupados en proyectos. Las apps se publican en https://<subdominio>.olimpia.cc. Para operarla desde un agente, conecta el servidor MCP https://api.olimpia.dev/mcp (`claude mcp add --transport http olimpia https://api.olimpia.dev/mcp` o `codex mcp add olimpia --url https://api.olimpia.dev/mcp`) e instala la skill con `bunx skills add olimpiacloud/olimpia-skills`. Sin OAuth, envía `Authorization: Bearer olimpia_pat_...` al MCP o a la API REST en https://api.olimpia.dev.",
    },
  },
});
