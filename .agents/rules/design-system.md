# Design System Rules & Constraints

These are hard, non-negotiable constraints for all UI/UX work in Linkdeck. Follow them across all pages and components.

- **Strict Token Adherence**: NEVER use arbitrary colors, spacing, or font sizes. All values MUST come from `modules/themes/tokens.ts` or `globals.css` CSS variables (e.g. `var(--accent)`, `var(--bg)`, `var(--theme-text)`).
- **Typography Mandate**: NEVER use Inter for display text. Display typography (`--font-display` or `fontDisplay`) must be Instrument Serif. Inter or system sans is only permitted for dense UI/body text.
- **Drop Shadows Restricted**: NEVER add drop shadows except on floating elements (modals, popovers, dropdowns). Flat borders and subtle contrast define layering.
- **No Gradients**: NEVER use gradients for backgrounds, text, or accents. Keep aesthetic clean, editorial, and high-contrast.
- **Icon Discipline**: NEVER use filled-circle icons or emoji as icons. Use crisp Lucide SVG stroke icons.
- **Hover Transitions**: All hover transitions must be `140ms ease-out` (`transition-all duration-140 ease-out`). No exceptions or arbitrary transition durations.
- **Accessible Focus Rings**: Every interactive element (buttons, links, inputs) must have an explicit visible focus ring: `2px solid var(--accent)` (or `focus-visible:ring-2 focus-visible:ring-theme-text`) with a `2px offset`.
- **Motion Accessibility**: Respect `prefers-reduced-motion`: disable all decorative and layout transitions/animations except focus rings.
- **Signature Component Protection**: The link button in `modules/widgets/definitions/link-button.tsx` is the signature element. Do not restyle or alter its markup/tokens without explicit user instruction.
