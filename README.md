# ProcyonShared — Monorepo `@procyon/*`

Repositorio **público** de recursos compartidos del ecosistema **Procyon** (`ProcyonWeb`, `ProcyonMediPCWeb`, `ProcyonCPYMLanding`, `ProcyonAstroBoiler`, `ProcyonProxyDB` y `ProcyonDashboard`).

> **Para agentes IA y desarrolladores:** Lee primero [AGENTS.md](./AGENTS.md) — contiene el mapa completo del ecosistema, bindings de Cloudflare y playbooks paso a paso para agregar bloques, animaciones y nuevos sitios.

## Paquetes

| Paquete | Ruta en GitHub | Responsabilidad |
| :--- | :--- | :--- |
| **`@procyon/contracts`** | `packages/contracts` | Contratos Zod v4, `PYON_BLOCK_REGISTRY`, temas (`PYON_CPYM_THEME`, `PYON_PROCYON_THEME`, `PYON_MEDIPC_THEME`), motion, `PyonContentRepository` y protocolo de preview |
| **`@procyon/theme`** | `packages/theme` | Tokens CSS `--pyon-*`, animaciones GPU consolidadas (MediPC + ProcyonWeb + CPYM), `pyon-icons.css` y `createPyonUnoConfig()` |
| **`@procyon/motion`** | `packages/motion` | Motor extensible (`initPyonMotion`), `PyonRevealModule`, `PyonReadingProgressModule` (`scaleX`), `PyonSpotlightModule`, `PyonTilt3dModule`, `PyonParallaxModule`, `PyonScrollSpyModule`, `PyonLenisModule` |
| **`@procyon/blocks-astro`** | `packages/blocks-astro` | `PyonBaseLayout.astro`, `PyonBlockRenderer.astro`, `PyonPreviewBridge.astro`, `PyonAnimatedIcon.astro` (cero-JS), `PyonAmbientOrbs.astro` y 10 bloques estándar `Pyon*` |

## Consumo desde otros repositorios (CI/Cloudflare compatible)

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

## Convenciones obligatorias

- **Identidad `Pyon*`**: prefijo `Pyon*` / `PYON_*` y tokens CSS `--pyon-*`.
- **SOLID**: SRP, OCP, LSP, ISP y DIP.
- **Dependencias internas**: entre paquetes de este monorepo siempre `peerDependencies: "*"` + `devDependencies: "workspace:*"` (nunca `file:../...` en `dependencies`).

## Comandos

```bash
pnpm install
pnpm typecheck
pnpm lint
```
