# ProcyonShared — Monorepo `@procyon/*`

[![Ecosystem](https://img.shields.io/badge/Procyon-Ingenier%C3%ADa%20Austral-4f7cff?style=flat-square&labelColor=09090b)](https://procyondev.cl)
[![Packages](https://img.shields.io/badge/paquetes-4-2dd4bf?style=flat-square&labelColor=09090b)](#paquetes)
[![Blocks Registry](https://img.shields.io/badge/PYON__BLOCK__REGISTRY-25%20bloques-4f7cff?style=flat-square&labelColor=09090b)](#cat%C3%A1logo-de-bloques)
[![Astro Blocks](https://img.shields.io/badge/blocks--astro-17%20est%C3%A1ndar-2dd4bf?style=flat-square&labelColor=09090b)](#cat%C3%A1logo-de-bloques)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&labelColor=09090b)](https://www.typescriptlang.org/)

Repositorio **público** y fuente única de verdad del ecosistema **Procyon**: contratos Zod v4, sistema de diseño `--pyon-*`, motor de motion GPU y bloques Astro 7 reutilizables consumidos por `ProcyonWeb`, `ProcyonMediPCWeb`, `ProcyonCPYMLanding`, `ProcyonAstroBoiler`, `ProcyonProxyDB` y `ProcyonDashboard`.

> **Para agentes IA y desarrolladores:** lee primero [AGENTS.md](./AGENTS.md) con el mapa completo de los 7 repositorios, bindings de Cloudflare y playbooks paso a paso.

---

## Arquitectura del Ecosistema

```mermaid
flowchart LR
  Shared["ProcyonShared (@procyon/*)"]
  Proxy["ProcyonProxyDB (api.procyondev.cl)"]
  Dash["ProcyonDashboard (panel.procyondev.cl)"]
  Sites["Sitios Astro 7 (procyondev.cl · medipc.cl · cpym.cl)"]

  Shared --> Proxy
  Shared --> Dash
  Shared --> Sites
  Dash -- "Better Auth + tRPC + R2" --> Proxy
  Dash <-- "postMessage (pyon:ping / sync-blocks / FLIP DnD)" --> Sites
```

## Paquetes

| Paquete | Ruta | Responsabilidad |
| :--- | :--- | :--- |
| **`@procyon/contracts`** | `packages/contracts` | Schemas Zod v4, `PYON_BLOCK_REGISTRY` (25 bloques), campos `object`/`section`, `PyonSiteSnapshotSchema` (`snapshot.ts`), presets de tema, motion, `PyonContentRepository` y protocolo `postMessage` (`pyon:ping`) |
| **`@procyon/theme`** | `packages/theme` | Tokens CSS `--pyon-*` (Identidad v2 «Ingeniería Austral»), animaciones GPU, `pyon-icons.css`, estilos FLIP DnD y `createPyonUnoConfig()` |
| **`@procyon/motion`** | `packages/motion` | Motor extensible `initPyonMotion` (GPU-only, `prefers-reduced-motion`): `Reveal`, `ReadingProgress`, `Spotlight`, `Tilt3d`, `Parallax`, `ScrollSpy`, `Lenis` |
| **`@procyon/blocks-astro`** | `packages/blocks-astro` | `PyonBaseLayout.astro`, `PyonBlockRenderer.astro`, `PyonPreviewBridge.astro` (handshake `pyon:ping`, `__pyonLastSyncedBlocks`, FLIP DnD y `data-pyon-bind` indexados), `PyonAnimatedIcon.astro` (cero-JS), `PyonAmbientOrbs.astro` y **17 bloques estándar `Pyon*`** |

## Catálogo de Bloques

| Categoría | Bloques Astro estándar (`packages/blocks-astro`) |
| :--- | :--- |
| **01 · Heros** | `PyonHeroShowcase`, `PyonHeroWithStats` |
| **02 · Contenido** | `PyonContactInfo`, `PyonContentBento`, `PyonCoverageTimeline`, `PyonEngineeringMetrics`, `PyonFeatureGrid`, `PyonProcessSteps`, `PyonTimelineSteps` |
| **03 · Colecciones** | `PyonBeforeAfterGallery`, `PyonPricingMatrix` *(con `currencyConfig` UF/CLP)* |
| **04 · Confianza** | `PyonBentoReviews`, `PyonCTASection`, `PyonFaqAccordion`, `PyonFaqWithCta`, `PyonInfiniteTicker` |
| **05 · Interactivo** | `PyonCatalogQuoter` *(multi-rubro: `menu-cards`, `service-list`, `bento-grid`, `<dialog>` nativo, carrito WhatsApp/`mailto:`, live-sync)* |

*(Además, `PYON_BLOCK_REGISTRY` registra 8 bloques especializados adicionales con wrappers/islas propias en `ProcyonWeb`, `ProcyonCPYMLanding` y `ProcyonMediPCWeb`, sumando 25 bloques totales editables desde Procyon Studio).*

## Consumo desde otros repositorios (compatible con Cloudflare Workers Builds)

```json
{
  "dependencies": {
    "@procyon/contracts": "github:RaccoonCaffeine/ProcyonShared#path:packages/contracts",
    "@procyon/theme": "github:RaccoonCaffeine/ProcyonShared#path:packages/theme",
    "@procyon/motion": "github:RaccoonCaffeine/ProcyonShared#path:packages/motion",
    "@procyon/blocks-astro": "github:RaccoonCaffeine/ProcyonShared#path:packages/blocks-astro"
  }
}
```

```bash
pnpm update @procyon/contracts @procyon/theme @procyon/motion @procyon/blocks-astro
```

## Convenciones Obligatorias

- **Identidad `Pyon*`:** prefijo `Pyon*` / `PYON_*` y tokens CSS `--pyon-*`.
- **SOLID:** SRP, OCP (`createPyonBlockRegistry`, `customBlocks`, `extraModules`), LSP, ISP y DIP.
- **Dependencias internas:** siempre `peerDependencies: "*"` + `devDependencies: "workspace:*"` (nunca `file:../...`).
- **Rendimiento:** cero `transition: all`, animaciones GPU (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`) y soporte `prefers-reduced-motion`.

## Comandos

```bash
pnpm install
pnpm typecheck
pnpm lint
```

## Licencia y Derechos

Copyright © 2026 ProcyonDev / RaccoonCaffeine — **Todos los derechos reservados.**

Este código fuente y sus paquetes asociados son **propiedad intelectual exclusiva de RaccoonCaffeine (ProcyonDev)**. Su visibilidad pública en GitHub responde únicamente a fines técnicos de consumo e instalación interna dentro del ecosistema Procyon y **no** otorga licencia open-source ni autoriza su copia, modificación, distribución o uso comercial por terceros sin autorización expresa por escrito. Ver [LICENSE](./LICENSE).
