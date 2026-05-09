<!-- AUTO-GENERATED from AGENTS.md — do not edit directly.
     Run `bash scripts/sync-agent-rules.sh` to regenerate. -->

---
description: Project conventions for AI Website Clone Template
alwaysApply: true
---
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# CLARA — Landing del agente CLARA (Hackathon Colombia 5.0)

## Producto
**CLARA — Contratos en Lenguaje Real y Abierto.** Plataforma agentic (orquestador MiniMax M2.7 + swarm de sub-agentes) que **traduce los contratos del SECOP II a lenguaje que cualquier ciudadano entiende**, le muestra los riesgos, los compara con vecinos, y le genera herramientas de acción concreta (derecho de petición, veeduría, denuncia).

Este repo es **solo la landing** — el producto agentic vive en `nicolas2601/orquestador-minimax`. Esta carpeta porta la landing v0 (HTML estático en `docs/clara/landing-v0.html`) a Next.js 16 + Tailwind v4 + shadcn/ui usando la skill `/clone-website`.

## Equipo · Syntax Error
- **Nathalia Quintero** ([@NathQuintero](https://github.com/NathQuintero)) — Frontend · Design tokens & A11y
- **Nicolás Moreno** ([@nicolas2601](https://github.com/nicolas2601)) — Backend · Capitán & Orquestador
- **Paula Saavedra** ([@Paulasaah](https://github.com/Paulasaah)) — Frontend · Integración API & E2E
- **Andre Julián** ([@Andrejulian21](https://github.com/Andrejulian21)) — Backend · Tools & sub-agentes

## Documentos vivos del proyecto
- `docs/clara/CONTEXT.md` — Handoff completo del proyecto CLARA. Stack, señales, datos reales de Santander, decisiones, equipo. **Lee esto antes de cualquier cambio de contenido.**
- `docs/clara/DESIGN.md` — Sistema de diseño Hex (tokens de color, tipografía, spacing, sombras). **Lee esto antes de cualquier cambio visual.**
- `docs/clara/landing-v0.html` — Versión HTML monolítica de la landing (hero con Typed.js, KPIs, las 3 señales, timeline, personas, footer). Es la fuente de verdad visual a portar.

## Datos reales (NO inventar)
Snapshot SECOP II del 2026-05-06, departamento de Santander:
- 47.128 contratos · $4.41 billones COP · 197 entidades · 27.412 contratistas únicos
- 87.01% prestación de servicios · 79.08% contratación directa
- 667 contratistas multi-entidad · top: Cooperativa Integral CTA (51/47), Servicios Integrados CTA (59/18), Jairo Osorio Caballero (66/21)

## Las 3 señales de CLARA
- **S-1 Objeto vago** — el contrato dice "apoyo a la gestión" sin entregables
- **S-2 Contratista en múltiples entidades** — misma empresa en 3+ entidades
- **S-3 Sobrecostos vs vecinos** — la entidad paga más que municipios similares

## Cómo portar la landing v0 a este template
```
/clone-website file:///C:/Users/quint/OneDrive/Escritorio/CLARA/index.html
```
La skill leerá la landing actual, extraerá tokens contra `docs/clara/DESIGN.md`, y reconstruirá las 7 secciones (Hero, El problema, Datos, Las 3 señales, Cómo funciona, Para quién, Footer) como componentes React tipados.

## Reglas de contenido (no negociables)
- **Cero datos inventados** — todos los números vienen de `docs/clara/CONTEXT.md`. Si necesitas un dato que no esté ahí, marcalo como TODO, no lo inventes.
- **Lenguaje ciudadano** — CLARA NO es un dashboard para auditores. Hablale a María (vendedora), Carlos (líder comunal), Estudiante.
- **Sistema Hex** — colores, tipografías y sombras vienen de `docs/clara/DESIGN.md`. Fonts sustitutas en Google: Playfair Display, Inter, IBM Plex Mono, Lato.

---

# Website Reverse-Engineer Template (base original)

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Next.js codebase using AI coding agents. The Next.js + shadcn/ui + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Radix primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React (default — will be replaced/supplemented by extracted SVGs)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utility classes, no inline styles
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** — match 1:1 first, customize later
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    icons.tsx       # Extracted SVG icons as React components
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  images/           # Downloaded images from target site
  videos/           # Downloaded videos from target site
  seo/              # Favicons, OG images, webmanifest
docs/
  research/         # Inspection output (design tokens, components, layout)
  design-references/ # Screenshots and visual references
scripts/            # Asset download scripts
```

## MOST IMPORTANT NOTES
- When launching Claude Code agent teams, ALWAYS have each teammate work in their own worktree branch and merge everyone's work at the end, resolving any merge conflicts smartly since you are basically serving the orchestrator role and have full context to our goals, work given, work achieved, and desired outcomes.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to regenerate platform-specific instruction files.
- After editing `.claude/skills/clone-website/SKILL.md`, run `node scripts/sync-skills.mjs` to regenerate the skill for all platforms.

# Website Inspection Guide

## How to Reverse-Engineer Any Website

This guide outlines what to capture when inspecting a target website via Chrome MCP or browser DevTools.

## Phase 1: Visual Audit

### Screenshots to Capture
- [ ] Every distinct page — desktop, tablet, mobile
- [ ] Dark mode variants (if applicable)
- [ ] Light mode variants (if applicable)
- [ ] Key interaction states (hover, active, open menus, modals)
- [ ] Loading/skeleton states
- [ ] Empty states
- [ ] Error states

### Design Tokens to Extract
- [ ] **Colors** — background, text (primary/secondary/muted), accent, border, hover, error, success, warning
- [ ] **Typography** — font family, sizes (h1-h6, body, caption, label), weights, line heights, letter spacing
- [ ] **Spacing** — padding/margin patterns (look for a scale: 4px, 8px, 12px, 16px, 24px, 32px, etc.)
- [ ] **Border radius** — buttons, cards, avatars, inputs
- [ ] **Shadows/elevation** — card shadows, dropdown shadows, modal overlay
- [ ] **Breakpoints** — when does the layout shift? (inspect with DevTools responsive mode)
- [ ] **Icons** — which icon library? custom SVGs? sizes?
- [ ] **Avatars** — sizes, shapes, fallback behavior
- [ ] **Buttons** — all variants (primary, secondary, ghost, icon-only, danger)
- [ ] **Inputs** — text fields, textareas, selects, checkboxes, toggles

## Phase 2: Component Inventory

For each distinct UI component, document:
1. **Name** — what would you call this component?
2. **Structure** — what HTML elements / child components does it contain?
3. **Variants** — does it have different sizes, colors, or states?
4. **States** — default, hover, active, disabled, loading, error, empty
5. **Responsive behavior** — how does it change at different breakpoints?
6. **Interactions** — click, hover, focus, keyboard navigation
7. **Animations** — transitions, entrance/exit animations, micro-interactions

### Common Components to Look For
- Navigation (top bar, sidebar, bottom bar)
- Cards / list items
- Buttons and links
- Forms and inputs
- Modals and dialogs
- Dropdowns and menus
- Tabs and segmented controls
- Avatars and user badges
- Loading skeletons
- Toast notifications
- Tooltips and popovers

## Phase 3: Layout Architecture

- [ ] **Grid system** — CSS Grid? Flexbox? Fixed widths?
- [ ] **Column layout** — how many columns at each breakpoint?
- [ ] **Max-width** — main content area max-width
- [ ] **Sticky elements** — header, sidebar, floating buttons
- [ ] **Z-index layers** — navigation, modals, tooltips, overlays
- [ ] **Scroll behavior** — infinite scroll, pagination, virtual scrolling

## Phase 4: Technical Stack Analysis

- [ ] **Framework** — React? Vue? Angular? Check `__NEXT_DATA__`, `__NUXT__`, `ng-version`
- [ ] **CSS approach** — Tailwind (utility classes), CSS Modules, Styled Components, Emotion, vanilla CSS
- [ ] **State management** — Redux (check DevTools), React Query, Zustand, Pinia
- [ ] **API patterns** — REST, GraphQL (check network tab for `/graphql` requests)
- [ ] **Font loading** — Google Fonts, self-hosted, system fonts
- [ ] **Image strategy** — CDN, lazy loading, srcset, WebP/AVIF
- [ ] **Animation library** — Framer Motion, GSAP, CSS transitions only

## Phase 5: Documentation Output

After inspection, create these files in `docs/research/`:
1. `DESIGN_TOKENS.md` — All extracted colors, typography, spacing
2. `COMPONENT_INVENTORY.md` — Every component with structure notes
3. `LAYOUT_ARCHITECTURE.md` — Page layouts, grid system, responsive behavior
4. `INTERACTION_PATTERNS.md` — Animations, transitions, hover states
5. `TECH_STACK_ANALYSIS.md` — What the site uses and our chosen equivalents
