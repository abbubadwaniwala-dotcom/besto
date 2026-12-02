---
name: Kinetic Enterprise
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#464554'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#777586'
  outline-variant: '#c7c4d7'
  surface-tint: '#5148d7'
  primary: '#2a14b4'
  on-primary: '#ffffff'
  primary-container: '#4338ca'
  on-primary-container: '#c1beff'
  inverse-primary: '#c3c0ff'
  secondary: '#006398'
  on-secondary: '#ffffff'
  secondary-container: '#5bb8fe'
  on-secondary-container: '#00476e'
  tertiary: '#00423d'
  on-tertiary: '#ffffff'
  tertiary-container: '#005c55'
  on-tertiary-container: '#7ed4ca'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#100069'
  on-primary-fixed-variant: '#372abf'
  secondary-fixed: '#cce5ff'
  secondary-fixed-dim: '#93ccff'
  on-secondary-fixed: '#001d31'
  on-secondary-fixed-variant: '#004b73'
  tertiary-fixed: '#9cf2e8'
  tertiary-fixed-dim: '#80d5cb'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#00504a'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.025em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: 2rem
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.75rem
    letterSpacing: -0.015em
  title-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '500'
    lineHeight: 1.5rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.375rem
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: 1.25rem
    letterSpacing: -0.005em
  label-sm:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.01em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '400'
    lineHeight: 1rem
    letterSpacing: 0em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies high-craft digital precision, architectural discipline, and unobtrusive efficiency. Engineered for modern SaaS workflows, it prioritizes legibility, spatial rhythm, and cognitive ease over decorative excess. The aesthetic synthesizes Modern Minimalist SaaS conventions with refined functional density: immaculate alignment, hairline border structures, subtle depth changes, and focused kinetic micro-interactions.

The visual tone communicates institutional stability combined with modern engineering agility. Interfaces built with this system feel deliberate, calm under heavy data density, and razor-sharp across all interaction points.

## Colors

The palette relies on a surgical distribution of neutral slates paired with focused chromatic accents:

- **Primary Accent (`#4338ca` - Deep Indigo):** Reserved for primary interactive verbs, focused input rings, key metrics, and active structural indicators. Avoid flooding the viewport; primary color density should not exceed 8% of the surface area.
- **Secondary (`#0284c7` - Cerulean Slate):** Supports secondary metrics, data visualization pathways, inline status callouts, and multi-tier badge distinctions.
- **Tertiary (`#0f766e` - Deep Teal):** Signals system health, confirmation workflows, and balanced non-destructive completion states.
- **Neutral Core (`#0f172a` - Slate 900):** Anchors the tonal architecture. Typography transitions down from pure slate text (`#0f172a`) to muted descriptive labels (`#64748b`). Background surfaces use layered slate neutrals: base canvas (`#f8fafc`), elevated card surfaces (`#ffffff`), and structural dividing borders (`#e2e8f0` to `#cbd5e1`).

## Typography

Typography relies entirely on the neutral rigor of Inter, optimized through optical tracking and distinct weight steps. Numerics and key data values are bound to tabular lining (`font-feature-settings: 'tnum' 1, 'cv05' 1`) to preserve vertical alignment across data grids and analytical summary tiles. 

Headings employ subtle negative letter-spacing to prevent sprawling and sustain optical density at large sizes. Body copy remains at zero tracking for effortless scanning across long documentation lines and dense table records.

## Layout & Spacing

The structural canvas implements a responsive fluid grid tied to strict horizontal rhythm rules:

- **Desktop (1024px+):** Fixed collateral navigation (sidebar width locked at 256px or collapsible to 68px icon-state). The primary stage utilizes a 12-column dynamic grid with a fixed 24px gutter and 32px canvas edge inset. Content containers max out at 1440px to maintain comfortable reading spans.
- **Tablet (768px - 1023px):** Sidebar converts to an off-canvas drawer or collapsed utility strip. The grid scales down to an 8-column layout with 24px gutters and 24px boundary margins.
- **Mobile (&lt;768px):** Single-column vertical stacking. Gutters and margins scale down uniformly to 16px (`1rem`). Navbars anchor to sticky viewport headers with bottom tab alternatives for primary workflows.

## Elevation & Depth

This system avoids heavy drop shadows, relying instead on a hybrid strategy of hairline borders and subtle ambient diffuse shadows:

- **Level 0 (Flat Base):** Background canvas (`#f8fafc`). Non-interactive, grounding layer without borders or shadows.
- **Level 1 (Cards, Data Panels, Form Sections):** Solid white surface (`#ffffff`) bounded by a subtle 1px border (`#e2e8f0`). Elevated with a soft ambient shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.03)`.
- **Level 2 (Dropdowns, Popovers, Flyout Menus):** Elevated card surface with increased diffuse spread: `0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -2px rgba(15, 23, 42, 0.04)` wrapped in `#cbd5e1` 1px border.
- **Level 3 (Modals, Command Palettes):** Centered floating focus. Shadow: `0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)`. Paired with a backdrop blur overlay (`rgba(15, 23, 42, 0.4)` with `backdrop-filter: blur(4px)`).

## Shapes

The interface embraces a crisp, modern architectural geometry. Sharp enough to feel professional and technical, but balanced with minimal softness (`roundedness: 1`):

- **Micro elements (Badges, Checkboxes, Tags):** `rounded` (0.25rem / 4px).
- **Interactive components (Buttons, Inputs, Selects):** `rounded-md` (0.375rem / 6px).
- **Structural containers (Cards, Modals, Flyout Panels):** `rounded-lg` (0.5rem / 8px).
- **Pills / Status Dots:** Circular/Full rounded (`rounded-full`) exclusively used for user avatars, count indicator badges, and active state pips.

## Components

### Buttons
- **Primary:** Solid `#4338ca` background, `#ffffff` text, 1px transparent border, subtle internal top inset highlight (`box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.15)`). Hover shifts to `#3730a3`.
- **Secondary / Outline:** `#ffffff` background, `#0f172a` text, 1px `#e2e8f0` border. Hover shifts background to `#f8fafc` and border to `#cbd5e1`.
- **Ghost:** Transparent background, `#475569` text. Hover shifts to `#f1f5f9` with text `#0f172a`.
- **Dimensions:** Compact height of 36px (py-2, px-3.5) with `label-md` typography.

### Input Fields & Controls
- **Text Inputs:** Height 38px, `#ffffff` background, 1px `#cbd5e1` perimeter border. Placeholder in `#94a3b8`. Focus state applies a 1px border transition to `#4338ca` and a soft indigo glow ring (`box-shadow: 0 0 0 3px rgba(67, 56, 202, 0.12)`).
- **Checkboxes & Radios:** 16px square/circle with `#ffffff` base and 1px `#cbd5e1` stroke. Checked state transitions to `#4338ca` fill with a crisp white check/pip icon.

### Cards & Panels
- **Structure:** Crisp white background bounded by 1px `#e2e8f0`. Header sections feature a distinct 1px border-bottom divider separating panel controls from the card body. Padding strictly maintains `space-lg` (24px) for desktop and `space-md` (16px) for compact viewports.

### Sidebar Navigation
- **Surface:** `#ffffff` canvas or `#f8fafc` subtle separation, bordered on the right with a 1px vertical hairline of `#e2e8f0`.
- **Items:** 36px row height with a 6px border radius. Inactive links feature `#64748b` text and icons. Hover state applies `#f1f5f9` background with `#0f172a` text. Active state applies a subtle tint `#eef2ff` with deep indigo text (`#4338ca`) and a bold indigo icon.

### Top Navbar
- **Surface:** Clean `#ffffff` canvas, 56px height, pinned to the top viewport with a subtle 1px bottom border (`#e2e8f0`) and diffuse Level 1 elevation on scroll. Houses global organization switchers, universal command search bar (`Cmd + K`), notifications, and user session menu.

### Chips & Badges
- **Status Badges:** Height 22px, padding 2px 8px, font size `label-sm`. Low-saturation pastel fills with high-contrast foreground text (e.g., Active: `#ecfdf5` background, `#047857` text, `#a7f3d0` border).