# Nano Banana (Gemini 2.5 Flash Image) Prompt Cookbook

This cookbook maps **20 common design issues** during mockup iteration to **exact, proven prompt phrases** for Google AI Studio / Gemini 2.5 Flash Image (Nano Banana).

When iterating from `v1` to `v2+`, copy and append these exact modifier blocks to your prompt.

---

### 1. Eliminating Drop Shadows & Fuzzy Glows
**Problem:** The model renders card elevations with soft drop shadows or ambient glow.
```text
REFINEMENT — ELEVATION:
Remove all box shadows, drop shadows, and ambient glows completely. Every card, button, and container must be completely flat. Separation between elements must rely exclusively on 1px solid borders in #e7e7ea and subtle surface background shifts (#ffffff vs #f7f7f8).
```

### 2. Stripping Unwanted Background Gradients
**Problem:** The model introduces subtle radial or linear gradients across hero sections or buttons.
```text
REFINEMENT — MATERIALITY:
Eliminate all background gradients, mesh gradients, and color transitions. All surfaces must be solid, uniform colors: pure #ffffff for light canvases, #f7f7f8 for secondary containers, and #111113 for primary buttons. Zero color fade.
```

### 3. Increasing Section Whitespace & Breathing Room
**Problem:** Sections feel cramped or stacked too tightly against each other.
```text
REFINEMENT — VERTICAL RHYTHM:
Significantly increase negative space between sections to 96px vertical padding. Increase internal card padding to 32px. Give the hero headline 40px of clearance above the subtitle. Let the layout breathe with expansive, intentional whitespace.
```

### 4. Enlarging Display Headlines (Editorial Impact)
**Problem:** The headline looks like standard corporate sans-serif or is too small.
```text
REFINEMENT — TYPOGRAPHY:
Render the primary headline in high-contrast editorial serif (Instrument Serif), 96px tall, weight 400, tight -0.03em letter spacing. It must dominate the top half of the screen with bold, literary confidence. Two lines maximum, centered.
```

### 5. Tightening Border Radii (Removing "Bubbly" Pill Corners)
**Problem:** The model renders buttons as pill-shaped or cards with oversized 24px+ rounded corners.
```text
REFINEMENT — GEOMETRY:
Reduce border radii across all elements. Buttons must have a tight 6px to 8px corner radius. Cards and containers must be exactly 12px radius. Prohibit pill-shaped buttons (stadium radius) and circular icons.
```

### 6. Converting Link Buttons into Editorial Typographic Blocks
**Problem:** Link buttons look like generic website CTA bubbles.
```text
REFINEMENT — SIGNATURE COMPONENT:
The link buttons must be full-width 56px tall rectangular rows: transparent background, 1px solid border #e7e7ea, 18px horizontal padding, left-aligned 15px typography, a single muted 16px icon on the far left, and a small 14px chevron arrow on the far right. They should look like editorial typography, not bubbly app buttons.
```

### 7. Removing Device Frames / Perspective Angling
**Problem:** The model wraps the UI in an isometric MacBook, angled iPhone, or decorative desk scene.
```text
REFINEMENT — CAMERA & VIEWPORT:
Render as a flat 2D viewport screenshot looking directly at the browser screen (0 degree orthographic angle). Do not place inside a laptop frame, phone shell, desk mockup, or 3D perspective tilt. Flat, edge-to-edge UI canvas.
```

### 8. Fixing Blurry or Hallucinated Text Strings
**Problem:** Secondary copy or labels become illegible squiggle text.
```text
REFINEMENT — TEXT CLARITY:
Render all text with crisp, high-resolution vector sharpness. Every character must be readable. Render exact words: "[Insert exact text string here]". Monospace labels must use JetBrains Mono in 11px uppercase with +0.08em letter spacing.
```

### 9. Shifting to Dark Mode / Terminal Theme
**Problem:** Need to produce the dark palette or Terminal theme mockup from a light baseline.
```text
REFINEMENT — THEME SHIFT:
Convert the entire UI to high-contrast Dark Mode (Terminal theme):
- Canvas background: #0b0b0c
- Container / card background: #141416
- Text: #f5f5f7
- Borders: 1px solid #26262b
- Accent / active indicators: electric cobalt #3b82f6
- Font styling: monospace headers and tabular metrics throughout.
```

### 10. De-cluttering Dense Cards & Modals
**Problem:** Cards have too many badges, icons, divider lines, and text blocks.
```text
REFINEMENT — DENSITY:
Strip secondary badges, colored tags, and redundant divider lines. Keep only: one 11px uppercase category label, the primary 20px title, a 2-line 14px muted description, and one action button. Simplify the hierarchy to create calm visual focus.
```

### 11. Adding Subtle 1px Architectural Separation Lines
**Problem:** Containers blend into the background without clean structure.
```text
REFINEMENT — BORDERS:
Add crisp, hair-thin 1px solid borders in #e7e7ea around all cards, table rows, and navigation headers. Ensure borders are strictly 1px with no blurred antialiasing or double outlines.
```

### 12. Making the Sidebar Lean and Flush
**Problem:** The dashboard sidebar looks like a floating grey box or is too wide.
```text
REFINEMENT — SIDEBAR:
The left navigation sidebar must be exactly 240px wide, flush to the left edge and full height, separated from the main content canvas by a single 1px vertical border in #e7e7ea. Nav item rows must be 40px tall with generous left padding (16px) and subtle hover indicator.
```

### 13. Establishing a 50/50 Split Auth Screen
**Problem:** Login modal is a centered box floating in empty space instead of a split layout.
```text
REFINEMENT — SPLIT LAYOUT:
Divide the screen into two equal 50% vertical columns:
- Left 50%: Pure white background (#ffffff) with the minimal login form floating with 48px padding (no outer card border).
- Right 50%: Soft grey (#f7f7f8) background showcasing a scaled, slightly blurred preview of a live Linkdeck user page.
```

### 14. Enforcing Strict Left-Aligned Typography
**Problem:** The model centers text blocks that should be left-aligned (titles, subtitles, button labels).
```text
REFINEMENT — ALIGNMENT:
Align all section titles, subtitles, widget rows, and descriptions strictly to the left edge. Only the hero headline and social proof metrics should remain centered. Everything else follows a strong left typographic margin.
```

### 15. Formatting Authentic Tabular Numbers & Stats
**Problem:** Stats look like generic body text without financial/dashboard rigor.
```text
REFINEMENT — METRICS ROW:
Render stat counters in 32px Inter with font-variant-numeric: tabular-nums. Accompany each number with an 11px uppercase letterspaced label above it ("TOTAL VIEWS", "UNIQUE VISITORS") and a compact trend badge below ("+18% vs last week") with a small 12px green up-arrow.
```

### 16. Replacing Stock Photo Avatars with Geometric Marks
**Problem:** The model inserts photo avatars of people into mockups.
```text
REFINEMENT — AVATARS:
Replace all photo avatars with abstract, minimalist geometric marks (a 48px circle with a subtle monochrome glyph or duo-tone geometric initial). No photographic human faces.
```

### 17. Adjusting Mobile Viewport Rhythm (9:16)
**Problem:** The mobile version has tiny desktop-scaled text or squished columns.
```text
REFINEMENT — MOBILE VIEWPORT:
Reformat strictly for a mobile screen (9:16, 390px content width):
- Stack all columns into a single vertical flow
- Reduce headline to 48px Instrument Serif
- Horizontal page padding: 20px
- Buttons: 48px minimum touch height with full width
- Hide desktop header navigation items; display only wordmark and single "Sign in" action.
```

### 18. Highlighting Selected State in Editor Canvas
**Problem:** The canvas preview doesn't show which widget is being edited.
```text
REFINEMENT — CANVAS INSPECTOR:
Inside the mobile phone preview on the canvas, place a crisp 1px active selection border (#111113 or cobalt blue) around the currently selected widget ("Link Button"), with tiny blue corner resize/focus pips, indicating it is actively being configured in the right inspector sidebar.
```

### 19. Differentiating Theme Cards Visually
**Problem:** Theme picker cards all look like identical grey boxes with different labels.
```text
REFINEMENT — THEME PREVIEWS:
Each of the 8 theme preview cards must vividly reflect its theme tokens:
- "Terminal": Pitch black card, green/cyan monospace text, neon accents.
- "Editorial": Warm cream background (#fdfbf7), serif headers, dark brown ink text.
- "Minimal": Pure stark white, ultra-thin hairline borders, black Swiss typography.
- "Warm Earth": Terracotta/sand tones and soft organic cards.
Ensure immediate, distinct visual contrast between each card.
```

### 20. Making the Primary CTA Commanding & Solid Black
**Problem:** CTA buttons blend into the background or look like ghost outlines.
```text
REFINEMENT — PRIMARY CTA:
The primary action button ("Claim your Linkdeck →" / "Get started") must be solid deep black (#111113) with sharp white text (#ffffff), 48px height, 24px horizontal padding, 8px radius, and a subtle trailing arrow icon. It must command immediate visual hierarchy.
```
