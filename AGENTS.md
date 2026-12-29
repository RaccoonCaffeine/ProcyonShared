# AGENTS.md — Guía Maestra del Ecosistema Procyon (`ProcyonShared`)

Este documento entrega **todo el contexto arquitectónico y operativo** para que cualquier agente IA o desarrollador pueda agregar bloques, animaciones, temas o nuevos sitios de clientes sin romper el ecosistema **Procyon**.

---

## 1. Mapa del Ecosistema (7 Repositorios)

| Repositorio | Tipo | Hosting / Runtime | Dominio / Rol |
| :--- | :--- | :--- | :--- |
| **`ProcyonShared`** *(público)* | Monorepo `pnpm` (`@procyon/*`) | GitHub (`#path:packages/*`) | Fuente única de contratos, tema, motion y bloques Astro |
| **`ProcyonProxyDB`** *(público)* | API Backend | Cloudflare Workers (`procyon-proxy-db`) | `https://api.procyondev.cl` — Hono + tRPC + Better Auth + D1 (`procyon-cms-db`) + R2 (`procyon-media`) |
| **`ProcyonDashboard`** *(privado)* | Panel Visual CMS | Cloudflare Workers / `vinext` (`procyon-dashboard`) | `https://panel.procyondev.cl` — Editor visual (`PyonVisualPreviewPane`), auth/tRPC/R2 vía `ProcyonProxyDB` |
| **`ProcyonWeb`** *(privado)* | Sitio Astro 7 | Cloudflare Workers Static Assets (`procyon-web`) | `https://procyondev.cl` + `/preview` — `clienteId`: `bbb50948-2afb-492b-aa09-ff0d402b8c21` |
| **`ProcyonMediPCWeb`** *(privado)* | Sitio Astro 7 + Worker | Cloudflare Workers (`procyonmedipcweb`) | `https://medipc.cl` + D1 `medipc-db` + R2 `medipc-media` + `/seguimiento/*` + `/preview` — `clienteId`: `cb8f3b1c-239a-44ff-a251-41b95e01509d` |
| **`ProcyonCPYMLanding`** *(privado)* | Sitio Astro 7 | Cloudflare Workers Static Assets (`procyon-cpym-landing`) | `https://procyon-cpym-landing.gtpcasa.workers.dev` (`cpym.cl` pendiente DNS) + `/preview` — `clienteId`: `6c23ce36-7d4f-4d2a-adb4-9a3082ea55a7` |
| **`ProcyonAstroBoiler`** *(privado)* | Plantilla Astro 7 | Cloudflare Workers Static Assets (`procyon-astro-boilerplate`) | Boilerplate oficial para nuevos clientes |

### Flujo de datos y publicación
```text
ProcyonDashboard (Editor Visual)
   ├── iframe → <sitio>/preview (postMessage: PyonPreviewBridge ↔ PyonVisualPreviewPane)
   ├── /api/auth/*   → ProcyonProxyDB/api/auth/*   → D1 (procyon-cms-db)
   ├── /api/trpc/*   → ProcyonProxyDB/trpc/*       → D1 (procyon-cms-db, multi-tenant por cliente_id)
   ├── /api/upload   → ProcyonProxyDB/api/media/upload → R2 (procyon-media)
   └── Botón Publicar → pages.publicarSitio → Cloudflare Deploy Hook → rebuild estático del sitio Astro
```

### Recursos Cloudflare (cuenta `8243185e167426b97d0263f7cee9e5c2`)
- **CMS Compartido:** D1 `procyon-cms-db` (`96755737-c0fa-43f1-8532-be8c84e0f3a8`) + R2 `procyon-media`.
- **MediPC dedicado (NO tocar desde otros repos):** D1 `medipc-db` (`8685b43c-03ed-470c-9780-089281601f41`) + R2 `medipc-media`.

---

## 2. Convenciones Obligatorias (`Pyon*` + SOLID)

1. **Identidad `Pyon*` / `PYON_*` / `--pyon-*`**:
   - Todos los componentes Astro, módulos de motion, schemas, tipos, servicios y utilidades exportadas llevan prefijo `Pyon*` (constantes `PYON_*`).
   - Los bloques compartidos consumen **exclusivamente tokens CSS `--pyon-*`** (nunca colores hardcodeados de una marca específica).
2. **Principios SOLID**:
   - **SRP**: Un archivo/módulo = una responsabilidad (`PyonBlockTypes.ts`, `PyonBlockSchemas.ts`, `PyonBlockRegistry.ts`, `motion/modules/Pyon*Module.ts`, `PyonMediaStorage.ts`, `PyonPublishService.ts`).
   - **OCP**: Extender vía `createPyonBlockRegistry(extras)`, `customBlocks` en `PyonBlockRenderer`, y `extraModules` en `initPyonMotion`. No romper contratos existentes.
   - **LSP / ISP**: Interfaces pequeñas (`PyonMotionModule`, `PyonContentRepository`, `PyonMediaStorageAdapter`, `PyonPublishAdapter`).
   - **DIP**: Los sitios Astro leen contenido mediante `PyonContentRepository` + `createPyonFallbackContentLoader(...)`.
3. **Empaquetado inter-paquete compatible con GitHub `#path:`**:
   - Como los repositorios consumidores instalan desde `github:RaccoonCaffeine/ProcyonShared#path:packages/<pkg>`, las dependencias entre paquetes internos (`@procyon/*`) **SIEMPRE** van en `peerDependencies` (con `"*"`) y en `devDependencies` (con `"workspace:*"`), **NUNCA** con `file:../...` en `dependencies`.

---

## 3. Estructura de Paquetes en `ProcyonShared`

- **`packages/contracts` (`@procyon/contracts`)**:
  - `src/blocks/PyonBlockTypes.ts` — Tipos base, `PyonBlockField` (incluye `type: 'object'`, `fields`, `section`) y `normalizePyonBlock`.
  - `src/blocks/PyonBlockSchemas.ts` — Schemas Zod v4 por bloque (incluye `PyonCatalogQuoterSchema`).
  - `src/blocks/PyonReusableBlockSchemas.ts` — Schemas Zod v4 de bloques reutilizables avanzados.
  - `src/blocks/PyonBlockRegistry.ts` — `PYON_BLOCK_REGISTRY` (**25 bloques**), `getPyonBlockDefinition`, `createPyonBlockRegistry`.
  - `src/snapshot.ts` — `PyonSiteSnapshotSchema`, `PYON_SNAPSHOT_VERSION`, `parsePyonSiteSnapshot` (exportación/importación manual JSON).
  - `src/theme/PyonThemeSchema.ts`, `PyonThemeCss.ts`, `PyonThemePresets.ts` (`PYON_CPYM_THEME`, `PYON_PROCYON_THEME`, `PYON_MEDIPC_THEME`).
  - `src/motion/PyonMotionSchema.ts` — `PYON_DEFAULT_MOTION_CONFIG`.
  - `src/content/PyonContentRepository.ts` — Contrato DIP de carga de contenido.
  - `src/preview.ts` — Protocolo `postMessage` (`pyon:ping`, `pyon:preview-ready`, `pyon:sync-blocks`, `pyon:sync-theme`, `pyon:sync-motion`, `pyon:block-reorder`).
- **`packages/theme` (`@procyon/theme`)**:
  - `src/base.css` — Tokens `--pyon-*`, reveal bidireccional (`:is(html.js, html.pyon-js)`), barra GPU `#pyon-scroll-progress` (`scaleX`), shimmer, arrow nudge, tilt 3D, hero stagger, rotador Zero-CLS, comparador antes/después, benchmarks, flow nodes, orbes GPU `.pyon-orb-*`, glassmorphism, preview overlays FLIP DnD y `prefers-reduced-motion`.
  - `src/pyon-icons.css` — Animaciones SVG inline (`draw`, `pulse`, `bounce`, `spin`, `wiggle`, `inView`, `hover`, `loop`, `periodic`, `mount`).
  - `src/preset.ts` — `presetPyon()` y `createPyonUnoConfig()` (resuelve dinámicamente el glob de `node_modules/@procyon/blocks-astro` para CI y local).
- **`packages/motion` (`@procyon/motion`)**:
  - `src/PyonMotionEngine.ts` — `initPyonMotion(config, extraModules)`.
  - `src/modules/` — `PyonRevealModule`, `PyonReadingProgressModule`, `PyonSpotlightModule`, `PyonTilt3dModule`, `PyonParallaxModule`, `PyonScrollSpyModule`, `PyonLenisModule`.
  - Utilidades: `PyonScrollLock.ts`, `PyonFloatingContact.ts`, `PyonBusinessHours.ts`.
- **`packages/blocks-astro` (`@procyon/blocks-astro`)**:
  - `src/layouts/PyonBaseLayout.astro` — Layout base SEO + JSON-LD + `noindex`/`gscVerification` + `<slot name="head" />` + `js`/`pyon-js` + preload no bloqueante de fuentes.
  - `src/privacy/` (`@procyon/blocks-astro/privacy`) — `createPyonConsentStore` (`PyonConsent.ts`, Ley N° 21.719) y `createPyonAnalyticsClient` (`PyonAnalytics.ts`: Consent Mode v2, CF Web Analytics, Meta Pixel opcional y atribución UTM solo en `sessionStorage`).
  - `src/components/PyonCookieConsent.astro` — Banner reutilizable sin *dark patterns* (tokens `--pyon-*`, SVG inline, reapertura vía `[data-open-cookie-settings]`).
  - `src/PyonBlockRenderer.astro` — Renderizador extensible (`customBlocks`).
  - `src/preview/PyonPreviewBridge.astro` — Puente `postMessage` para `ProcyonDashboard` (handshake `pyon:ping`, buffer `window.__pyonLastSyncedBlocks`, reordenamiento DOM no destructivo, FLIP DnD levantado y `data-pyon-bind` indexados).
  - `src/components/PyonAnimatedIcon.astro` + `src/icons/` — Íconos SVG inline Lucide cero-JS.
  - `src/components/PyonAmbientOrbs.astro` — Orbes GPU con tokens `--pyon-*`.
  - `src/blocks/` — **17 bloques estándar** (`PyonHeroShowcase`, `PyonHeroWithStats`, `PyonInfiniteTicker`, `PyonContentBento`, `PyonCoverageTimeline`, `PyonEngineeringMetrics`, `PyonFeatureGrid`, `PyonProcessSteps`, `PyonTimelineSteps`, `PyonBeforeAfterGallery`, `PyonPricingMatrix`, `PyonBentoReviews`, `PyonCTASection`, `PyonFaqAccordion`, `PyonFaqWithCta`, `PyonContactInfo`, `PyonCatalogQuoter`) registrados en `PyonStandardBlocks.ts`.

---

## 4. Playbook: Cómo agregar un nuevo bloque reutilizable

1. **Schema Zod**: Agrega `Pyon<Nombre>Schema` en `packages/contracts/src/blocks/PyonBlockSchemas.ts`.
2. **Registro**: Agrega la entrada en `PYON_BLOCK_REGISTRY` (`packages/contracts/src/blocks/PyonBlockRegistry.ts`) con `tipo`, `nombreBloque`, `label`, `description`, `defaultContent`, `fields` (para el formulario del Dashboard) y `schema`.
3. **Componente Astro**: Crea `packages/blocks-astro/src/blocks/Pyon<Nombre>.astro` usando únicamente tokens `--pyon-*`, clases UnoCSS y atributos `data-pyon-reveal` / `PyonAnimatedIcon` si aplica.
4. **Registro Astro**: Agrégalo a `PYON_STANDARD_BLOCKS` en `packages/blocks-astro/src/blocks/PyonStandardBlocks.ts`.
5. **Validar y publicar**:
   ```bash
   pnpm install && pnpm typecheck && pnpm lint
   git add -A && git commit -m "feat(blocks): add Pyon<Nombre>" && git push origin main
   ```
6. **Consumidores**: En `ProcyonDashboard` y en los sitios Astro que lo usen, ejecuta:
   ```bash
   pnpm update @procyon/contracts @procyon/theme @procyon/motion @procyon/blocks-astro
   ```
   El Dashboard genera automáticamente los campos de edición leyendo `PYON_BLOCK_REGISTRY`.

---

## 5. Playbook: Cómo agregar una nueva animación o efecto

1. Define los estilos/keyframes en `packages/theme/src/base.css` (o `pyon-icons.css`):
   - Usa siempre `:is(html.js, html.pyon-js)` para no ocultar contenido sin JS.
   - Anima solo propiedades GPU (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`). **Evita `transition: all`** y layout reflows (`width`/`top`/`left`).
   - Agrega la regla correspondiente dentro de `@media (prefers-reduced-motion: reduce)`.
2. Si requiere JS, crea un módulo `packages/motion/src/modules/Pyon<Efecto>Module.ts` implementando `PyonMotionModule` (`respectsReducedMotion: true`), devuélvelo con función de cleanup y regístralo en `PyonMotionEngine.ts` + `packages/motion/src/index.ts`.
3. Actualiza el schema `PyonMotionConfigSchema` si debe ser configurable por cliente desde el Dashboard.

---

## 6. Playbook: Cómo crear un nuevo sitio cliente desde `ProcyonAstroBoiler`

1. Clonar o duplicar `ProcyonAstroBoiler` en un nuevo repo privado en GitHub.
2. Ajustar `wrangler.jsonc` (`name` único del Worker y `routes` si tiene dominio custom) y `public/_headers` (mantener el override de `/preview` para `frame-ancestors` del Dashboard).
3. Instalar las fuentes de la marca con `@fontsource-variable/*` (cero llamadas bloqueantes a Google Fonts).
4. Definir el tema `PyonThemeConfig` y el fallback local en `src/data/*` + conectar `src/lib/PyonContentLoader.ts`.
5. Hacer push a `main`, desplegar el Worker inicial (`pnpm build && pnpm exec wrangler deploy`), conectarlo a **Cloudflare Workers Builds** desde GitHub y crear su **Deploy Hook** para pegarlo en `ProcyonDashboard`.

---

## 7. Checklist Obligatorio (PageSpeed 100/100 y Cloudflare Workers)

- **PageSpeed 100/100**: fuentes auto-alojadas (`@fontsource-variable/*`), `fetchpriority="high"` en recurso LCP, `loading="lazy" decoding="async"` bajo el pliegue, `public/_headers` con `Cache-Control: public, max-age=31536000, immutable` para `/_astro/*` y `/fonts/*`, cero JS innecesario (usar `PyonAnimatedIcon.astro` inline).
- **Preview visual**: `/preview` excluido de `@astrojs/sitemap` y con override `! X-Frame-Options` + `Content-Security-Policy: frame-ancestors 'self' http://localhost:3002 http://127.0.0.1:3002 https://*.procyondev.cl`.
- **Cloudflare Workers**: `compatibility_date` vigente, `observability.enabled: true` y `observability.traces.enabled: true`, `wrangler types` tras cambios de bindings, cero secretos hardcodeados.
