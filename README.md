# @procyon/shared

<p align="center">
  <img src="https://raw.githubusercontent.com/RaccoonCaffeine/ProcyonAstroBoiler/main/assets/Procyon%20Black.svg" alt="Logo Procyon" width="100" height="100" />
</p>

<h3 align="center">Logica y Tipos Compartidos del Ecosistema Procyon</h3>

Paquete compartido de **tipos TypeScript**, **schemas Zod** y **constantes** para todo el ecosistema Procyon.

## Reglas

- SOLO logica y tipos — NO estilos
- Prefijo `Pyon*` en todos los identificadores
- NO incluir dependencias de UI/framework
- Compatible con Astro, Next.js, Hono, y cualquier runtime TypeScript

## Estructura

```
src/
├── index.ts      → Re-exportaciones
├── types.ts      → Interfaces Pyon*
├── schemas.ts    → Schemas Zod Pyon*
└── constants.ts  → Planes, extras, config
```

## Licencia

**Todos los derechos reservados.** Desarrollo privado — Propiedad de RaccoonCaffeine.
