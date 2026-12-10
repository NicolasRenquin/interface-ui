---
name: interface-ui
description: Apply Nico's Interface UI design system whenever building or restyling an app or website UI for him (React, Tailwind v4, shadcn, Motion), unless he says the project has its own visual identity.
---

# Interface UI

Use this design system by default for every "standard" app Nico builds (internal tools and client apps). Skip it only when he says a project has its own graphic identity.

## Setup in a project
1. Tailwind v4 + shadcn (`npx shadcn@latest init`).
2. Add to `components.json`: `"registries": { "@interface": "https://nicolasrenquin.github.io/interface-ui/r/{name}.json" }`.
3. `npx shadcn@latest add @interface/theme` then the components needed (button, badge, tabs, search-field, filter-chips, kpi-card, pill-bar-chart, progress-list, section-header, data-table).
4. Fonts Geist / Geist Mono; `<MotionConfig reducedMotion="user">` at the root.
5. For anything not in the registry (dialog, dropdown, select, tooltip, toast, accordion, sheet…), use shadcn or @fluid components styled by the theme.

## Rules
- Monochrome like shadcn. Colour only for statuses (dot + word) and gradient KPI cards (max 2 per screen).
- One black primary pill per screen; everything else secondary, ghost or outline.
- Controls are pills; cards 16px radius; popovers 12px; list items 8px. Heights 34/28/40px.
- Canvas #f4f3f7, white surfaces with a 1px ring; dark mode uses progressively lighter surfaces.
- Type: Geist; page titles 32–34px/600 tight; dashboard display titles 64–68px/500 with the second word muted; table headers 11px caps on a 2px ink rule; tabular numbers right-aligned.
- Lists & menus (sports-leaderboard style): expandable rows, editorial text tabs (19px/600 with 3px underline), navigation menus without icons in 600.
- Motion: spring.fast (hover, rows), spring.moderate (tabs, menus, drawers), spring.slow (dialogs, KPI); exits one tier faster; fluid hover in lists.
- Responsive: full sidebar ≥1200px, icon rail 768–1199px, bottom tab bar and card lists <768px.
- French UI by default, sentence case, fr-BE number formats (48 920,00 €).

Full reference: https://nicolasrenquin.github.io/interface-ui/ (source: docs/index.html in github.com/NicolasRenquin/interface-ui). For a site that is not React + Tailwind v4, recreate the theme tokens as CSS variables and follow the same rules.
