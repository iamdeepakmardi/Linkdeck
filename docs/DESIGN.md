# Linkdeck — Design System & UI/UX Directives

## 1. Aesthetic Direction: "Refined Editorial"
Inspired by Read.cv, Rauno Freiberg's site, Are.na, and Linear's marketing design. Linkdeck prioritizes confident typography, tactile restraint, and structured negative space. Typography does the heavy lifting, and the full-width link button serves as the visual anchor.

### Skill Dials (`@taste-skill`)
- **`DESIGN_VARIANCE: high` (8/10)**: Opinionated layout composition, asymmetric hierarchy, distinct personality across all 8 shipped themes.
- **`MOTION_INTENSITY: low` (3/10)**: Restrained, tactile micro-interactions (+2px chevron hover slide, 140ms ease-out transitions). No gratuitous loops or disorienting 3D.
- **`VISUAL_DENSITY: medium` (4/10)**: Generous whitespace and intentional vertical rhythm (32px widget gaps, 64px section separation).

---

## 2. Typographic Stack (`@ui-ux-pro-max`)
- **Display Font (`--font-display`)**: `Instrument Serif` (400 weight, editorial elegance, tight tracking `-0.03em`). Mandatory for all major titles and hero headings. Inter is prohibited for display text.
- **Body & UI Font (`--font-sans`)**: `Inter` (-apple-system, BlinkMacSystemFont). Used for readable body copy, form fields, and navigation.
- **Micro & Monospace (`--font-mono`)**: `JetBrains Mono`. Used for micro labels, status pills, slugs, and statistics.

### Typographic Scale
- `--text-display`: `88px / 1.02 / -0.03em` (desktop) · `48px / 1.08 / -0.02em` (mobile)
- `--text-h1`: `40px / 1.1 / -0.02em` (desktop) · `32px / 1.15` (mobile)
- `--text-h2`: `22px / 1.25 / -0.01em`
- `--text-body`: `16px / 1.6`
- `--text-small`: `14px / 1.5`
- `--text-micro`: `12px / 1.4 / +0.08em uppercase`

---

## 3. Color & Materiality
- **Monochrome Editorial Palette**:
  - Light mode: `#ffffff` canvas, `#111113` high-contrast foreground, `#f7f7f8` subtle surface, `#e7e7ea` border, `#5b5b66` muted.
  - Dark mode: `#0b0b0c` canvas, `#f5f5f7` text, `#141416` surface, `#26262b` border, `#a1a1aa` muted.
- **Strict Shadow Ban**: Drop shadows are prohibited on cards, buttons, and page sections. Layering is defined by flat 1px borders and subtle contrast.
- **Strict Gradient Ban**: Gradients are forbidden for backgrounds, text, and accents.
- **Noise Overlay**: Subtle SVG fractal noise at `--noise-opacity: 0.025` (disabled under `prefers-reduced-motion` and on terminal/minimal/mono themes).

---

## 4. Signature Component: The Link Button
The Linkdeck link button is the defining element of the interface:
- Full-width block, left-aligned typography (no centered text).
- 16px Lucide icon on the left (muted $\to$ accent on hover).
- Trailing 14px chevron on the right (translates `+2px` on hover).
- Generous padding: `18px 20px`.
- Radius: `var(--radius, 12px)`.
- Border: `1px solid var(--border)`.
- Background: transparent.
- Hover state: border color darkens to `--text` at 40% with a strict `140ms ease-out` transition.
- Focus-visible ring: `2px solid var(--accent)` with `2px offset`.

---

## 5. Spacing Scale (Linear MCP Reference)
- `--space-1`: 4px
- `--space-2`: 8px
- `--space-3`: 12px
- `--space-4`: 16px
- `--space-6`: 24px
- `--space-10`: 40px
- `--space-16`: 64px
- `--space-24`: 96px

---

## 6. Verification & Quality Ledger
| Step | Target Surface | Verification Command | Screenshot Artifact |
|---|---|---|---|
| Step 1 | Core Tokens | `bun test && bun run typecheck` | `docs/screenshots/step1_tokens.png` |
| Step 2 | Design Directives | Documentation review | `docs/DESIGN.md` |
| Step 3 | Landing Nav & Hero | Playwright capture | `docs/screenshots/step3_landing_hero.png` |
| Step 4 | Landing Full Page | Playwright capture | `docs/screenshots/step4_landing_full.png` |
| Step 5 | Auth Pages | Split layout audit | `docs/screenshots/step5_auth_login.png` |
| Step 6 | Public Link Button | Signature element test | `docs/screenshots/step6_link_button.png` |
| Step 7 | Public Widgets | Renderer audit | `docs/screenshots/step7_public_widgets.png` |
| Step 8 | Public Page Rhythm | Noise & 32px rhythm | `docs/screenshots/step8_public_rhythm.png` |
| Step 9 | Editor Shell & Canvas | 3-pane workflow | `docs/screenshots/step9_editor.png` |
| Step 10 | Theme Picker | Mini-previews | `docs/screenshots/step10_theme_picker.png` |
| Step 11 | Dashboard & Stats | Hierarchy & tabular stats | `docs/screenshots/step11_dashboard.png` |
| Step 12 | Expand Modal | Copy trim & sequence | `docs/screenshots/step12_expand_modal.png` |
| Step 13 | 8 Themes Multi-viewport | 360 / 768 / 1280 audit | `docs/screenshots/step13_themes_audit.png` |
| Step 14 | Awwwards UI-Max | Scorecard $\ge 88/100$ | UI-Max Scorecard |
