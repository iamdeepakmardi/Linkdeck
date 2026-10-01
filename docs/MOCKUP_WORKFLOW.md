# Using Nano Banana (Gemini 2.5 Flash Image) for Linkdeck Mockups

This guide establishes the visual-first design workflow for Linkdeck. All surfaces must have approved high-fidelity mockups in `docs/mockups/` before any frontend implementation begins.

---

## 1. Accessing Nano Banana

Nano Banana corresponds to **Google Gemini 2.5 Flash Image**.

| Access Point | URL | Notes |
|---|---|---|
| **Google AI Studio** | `https://aistudio.google.com` | **Recommended**: Free, supports multi-image reference inputs, full temperature and system prompt control. |
| **Gemini Web App** | `https://gemini.google.com` | Quick scratchpad iterations. |
| **fal.ai** | `fal.ai/models/fal-ai/nano-banana` | Programmatic API access. |
| **Replicate** | `replicate.com` | Alternative cloud API. |

---

## 2. Directory Structure

```
docs/
├── design-refs/       # 1440px full-page reference screenshots
├── mockups/           # Approved and in-progress mockups (<surface>-v<N>.png)
├── screenshots/       # Codebase verification screenshots from Playwright
├── DESIGN.md          # Design system tokens and engineering directives
├── NANO_BANANA_COOKBOOK.md # 20 iteration prompt recipes
└── MOCKUP_WORKFLOW.md # This document
```

---

## 3. Base Prompt Template

Use this system template for all Linkdeck surfaces:

```
Design a high-fidelity UI mockup for a web application called Linkdeck.

STYLE DIRECTION:
- Editorial, confident, typographically driven
- Monochrome palette: #111113 text, #ffffff background, one accent color
- Display serif for headlines (Instrument Serif), sans for body (Inter), monospace for labels (JetBrains Mono)
- Generous whitespace, 64-96px between sections
- No gradients, no drop shadows, no 3D elements, no glowing effects
- Clean 1px borders in #e7e7ea where separation is needed
- Reference the attached screenshots for layout patterns

IMAGE SPEC:
- Aspect ratio: 16:9 (desktop) or 9:16 (mobile)
- Resolution: 1920x1080 (or 1080x1920 for mobile)
- Render as a clean browser mockup, no device frame unless specified
- Sharp text, readable at full resolution

SPECIFIC LAYOUT:
[surface layout specifications]

TEXT CONTENT (use exact strings):
[verbatim strings]

DO NOT INCLUDE:
- Fake testimonials or logos
- Stock photo avatars (use simple geometric placeholders)
- Any text that isn't specified above
- Rounded-pill buttons or filled-circle icons
- Drop shadows, fuzzy glow effects, or decorative gradients
```

---

## 4. Per-Surface Prompts

### 4a. Landing Page — Desktop (`docs/mockups/landing-desktop-v1.png`)
- **Aspect Ratio**: 16:9 (1920×1080)
- **References to attach**: `linktree-landing.png`, `beacons-landing.png`, `stripe-hero.png`
- **Key Elements**:
  - Sticky top nav (64px, 1px bottom border, "Linkdeck" wordmark, "Sign in", "Get started" black button)
  - Hero (centered, max-width 900px, Eyebrow: "A LINK-IN-BIO THAT GROWS WITH YOU", Headline: "Start with a link. Leave with a website." in Instrument Serif 96px, Sub: "The minimalist link-in-bio for creators who outgrow single-column lists.", CTAs: "Claim your Linkdeck →" & "See a live page →")
  - Large live product preview container (16px radius, 1px border)
  - "From links to a website." comparison section (Bio mode vs Expanded mode side by side)
  - "8 themes. One editor." (4×2 theme grid)
  - Alternating feature rows ("Modular widgets.", "Edge-fast.", "Private by default.")
  - Social proof metric row ("12,000+ pages · 340,000+ clicks · 8 themes")
  - 4-column footer

### 4b. Landing Page — Mobile (`docs/mockups/landing-mobile-v1.png`)
- **Aspect Ratio**: 9:16 (1080×1920)
- Single-column flow, 48px hero headline, 24px horizontal padding.

### 4c. Dashboard — Desktop (`docs/mockups/dashboard-desktop-v1.png`)
- **References to attach**: `linktree-dashboard.png`, `linear-dashboard.png`
- **Key Elements**:
  - 240px left sidebar (Nav items: Editor, Profile, Analytics, Inbox; User profile row bottom)
  - Header: "Welcome back, Deepak." in 28px Instrument Serif + "View Public Page" & "Edit Profile"
  - 3 Stats Cards: TOTAL VIEWS (1,247), UNIQUE VISITORS (892), TOTAL CLICKS (431) with tabular-nums
  - Primary "YOUR LINKDECK" card with avatar, URL pill, "Open Widget Editor →" CTA
  - Two-column bottom row: "EXPANSION" prompt + "RECENT ACTIVITY" list

### 4d. Editor — Desktop (`docs/mockups/editor-desktop-v1.png`)
- **References to attach**: Linktree editor screenshot
- **Key Elements**:
  - Top bar (56px): Back navigation, live link preview, theme trigger, device toggle
  - Left pane (280px): Widget catalog search & category list with drag handles
  - Center canvas: Flexible #f7f7f8 canvas with centered mobile device preview (Terminal theme active)
  - Right pane (320px): Contextual inspector for selected Link Button with labels & inputs

### 4e. Public Page — Desktop & Mobile (`docs/mockups/public-desktop-v1.png`)
- **References to attach**: `bento-profile.png`, `readcv-profile.png`
- **Key Elements**:
  - Centered max-width 640px column
  - Profile header: 96px avatar mark, "Deepak Mardi" (32px Instrument Serif), bio text
  - Editorial Link Buttons: 56px height, 18px 20px padding, left-aligned typography, trailing chevron
  - Visual blocks: Single full-width image with caption, 2-column image gallery, video embed block
  - Social icon row (6 icons, 24px gap)

### 4f. Auth / Login (`docs/mockups/auth-login-v1.png`)
- **Key Elements**:
  - 50/50 split layout
  - Left pane: Pure white background, "Welcome back." in Instrument Serif, Google/Apple auth, email/password form
  - Right pane: #f7f7f8 surface with subtle blurred preview of live Linkdeck page

### 4g. Theme Picker Modal (`docs/mockups/theme-picker-v1.png`)
- **Key Elements**:
  - 800px centered modal over dimmed backdrop
  - 4×2 grid of theme cards: Clean (Default), Minimal, Editorial, Soft, Bold, Terminal, Warm Earth, Mono Space
  - Each card contains an authentic miniature live preview with distinct theme tokens

---

## 5. Coding Agent Handoff Protocol

Once mockups in `docs/mockups/` receive sign-off:

1. Hand off to the Antigravity agent targeting:
   - `docs/mockups/landing-desktop.png` $\to$ `app/(marketing)/page.tsx`
   - `docs/mockups/dashboard-desktop.png` $\to$ `app/(dashboard)/dashboard/page.tsx`
   - `docs/mockups/editor-desktop.png` $\to$ `app/(dashboard)/editor/page.tsx`
   - `docs/mockups/public-desktop.png` $\to$ `app/[username]/page.tsx`
   - `docs/mockups/auth-login.png` $\to$ `app/(auth)/login/page.tsx`
   - `docs/mockups/theme-picker.png` $\to$ `components/themes/theme-picker.tsx`
2. Enforce Playwright verification: Capture browser snapshot at identical dimensions and save to `docs/screenshots/compare-<surface>.png`.
3. Require $\ge 90\%$ visual congruence before marking complete.
