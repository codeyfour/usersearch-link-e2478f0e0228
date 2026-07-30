---
name: VeriSource Hub Design System
description: Cyber-intelligence design system for VeriSource OSINT Hub
colors:
  primary: "#0ea5e9"
  primary-dark: "#0284c7"
  cyber-green: "#22c55e"
  neutral-bg: "#0f172a"
  neutral-surface: "#1e293b"
  neutral-text: "#f8fafc"
  neutral-muted: "#94a3b8"
  border-dark: "#334155"
typography:
  display:
    fontFamily: "Cal Sans, Inter, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Fira Code, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-secondary:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
---

# Design System: VeriSource Hub

## Overview

**Creative North Star: "The Cyber Intelligence Terminal"**

VeriSource Hub employs a high-contrast, dark-mode-first cyber intelligence aesthetic designed for intensive digital investigation workflows. It combines deep slate backgrounds (`#0f172a`) with translucent glassmorphic surfaces, vibrant cyan/blue primary accents (`#0ea5e9`), and neon cyber-green highlights (`#22c55e`).

The system prioritizes scannability, rapid tool identification, and minimal visual fatigue during long analytical sessions. Interactive elements provide subtle tactile feedback through smooth micro-elevation (`translateY(-2px)`) and luminous focus states.

**Key Characteristics:**
- Dark-mode-first slate atmosphere (`#0f172a` base, `#1e293b` surfaces).
- Translucent glassmorphism (`backdrop-filter: blur(10px)` with subtle borders).
- Dual accent palette: VeriSource Blue for primary actions, Cyber Green for status and terminal indicators.
- Monospace metadata elements (`Fira Code`) paired with clean sans-serif UI typography (`Inter`).

## Colors

The palette is engineered to maintain high contrast while evoking a professional cybersecurity research console.

### Primary
- **VeriSource Cyan-Blue** (`#0ea5e9`): Used for primary call-to-actions, active tab indicators, key interactive elements, and search highlights.
- **VeriSource Deep Blue** (`#0284c7`): Hover state for primary buttons and secondary gradient stops.

### Secondary
- **Cyber Green** (`#22c55e`): Used for online status indicators, security tags, terminal output, and verified tool badges.

### Neutral
- **Slate Abyss (Background)** (`#020617` / `#0f172a`): Base application canvas providing depth and low-eyestrain dark context.
- **Slate Surface (Containers)** (`#1e293b`): Card backgrounds, sidebars, and structural panels.
- **Slate Border** (`#334155`): Dividers, input outlines, and glass card borders.
- **Slate Text Main** (`#f8fafc`): High-contrast primary body text and titles.
- **Slate Text Muted** (`#94a3b8`): Secondary metadata, timestamps, and tool tags.

### Named Rules
**The Cyan Accent Rule.** Primary cyan `#0ea5e9` is reserved for focal interactive elements and active states. It must never occupy more than 15% of the visible viewport area at rest.

## Typography

**Display Font:** Cal Sans / Inter  
**Body Font:** Inter  
**Label/Mono Font:** Fira Code  

**Character:** Technical, clean, highly readable at dense sizes, with monospace accents for code dorks, URLs, and tags.

### Hierarchy
- **Display** (700, `clamp(2rem, 5vw, 3rem)`, line-height 1.2): Main page header and hero titles.
- **Headline** (700, `1.75rem`, line-height 1.3): Category section titles.
- **Title** (600, `1.125rem`, line-height 1.4): Tool card titles and modal headers.
- **Body** (400, `0.9375rem`, line-height 1.6): Tool descriptions and AI chat responses. Max line length 70ch.
- **Label** (500, `0.75rem`, letter-spacing 0.05em, uppercase/code): Tool tags, category badges, and keyboard shortcut hints.

### Named Rules
**The Monospace Tag Rule.** All search tags, dork queries, and technical parameters must render in `Fira Code` with subtle background pill wrappers.

## Layout

The spatial model relies on a responsive multi-column grid system (1 column on mobile, 2 on tablet, 3-4 on desktop) with a maximum container width of `1280px` (`max-w-7xl`).

- **Base Rhythm:** 8px base grid unit (`p-2`, `p-4`, `p-6`, `gap-4`, `gap-6`).
- **Density:** Compact to medium density optimizing tool scannability on desktop screens.
- **Responsive Behavior:** Navigation collapses into a mobile drawer overlay below `768px` (`md`).

## Elevation & Depth

VeriSource Hub favors tonal layering and glassmorphism over traditional heavy drop shadows.

### Shadow & Elevation Vocabulary
- **Glass Flat at Rest** (`background: rgba(15, 23, 42, 0.7)`, `border: 1px solid rgba(71, 85, 105, 0.3)`): Standard surface for cards, header, and search bar.
- **Cyan Pulse Glow** (`box-shadow: 0 0 20px rgba(14, 165, 233, 0.4)`): Active AI modal or key interactive highlight.
- **Card Hover Elevation** (`transform: translateY(-2px)`, `box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3)`): Interactive card hover state.

### Named Rules
**The Glass Surface Rule.** All card containers overlaying background glows must use translucent backdrop blur (`backdrop-filter: blur(10px)`) rather than flat solid fills.

## Shapes

- **Card & Modal Corners:** `rounded-2xl` (16px) for soft, modern enclosure.
- **Buttons & Inputs:** `rounded-xl` (12px) for comfortable touch/click targets.
- **Pills & Badges:** `rounded-full` (9999px) for search tags and category pills.
- **Borders:** Subtle `1px` continuous strokes (`border-slate-700/50`) defining container geometry.

## Components

### Primary Button
- **Shape:** `rounded-xl` (12px radius)
- **Primary Fill:** Linear gradient `from-[#0284c7] to-[#0ea5e9]`
- **Text:** White, semibold, `0.9375rem`
- **Padding:** `px-6 py-3`
- **Hover/Focus:** Gradient brightness boost, `translateY(-1px)`, focus ring `ring-2 ring-[#0ea5e9]`

### Secondary Button
- **Shape:** `rounded-xl` (12px radius)
- **Fill:** Slate-800 (`#1e293b`)
- **Text:** Slate-200 (`#e2e8f0`), semibold
- **Padding:** `px-6 py-3`
- **Hover:** Slate-700 (`#334155`) background shift

### Tool Card
- **Corner Style:** `rounded-xl` (12px)
- **Background:** Dark glass (`rgba(15, 23, 42, 0.7)`) with `1px` border (`rgba(71, 85, 105, 0.3)`)
- **Padding:** `p-5`
- **Hover:** `translateY(-2px)` shift with cyan icon highlight

### Search Input
- **Shape:** `rounded-xl` (12px)
- **Background:** Glass panel with search icon prefix and clear button suffix
- **Focus:** Glowing ring `ring-2 ring-VeriSource-500`

### Tag Chip
- **Style:** `rounded-full`, monospace text (`Fira Code`), background `bg-slate-800/80`, text `text-slate-300`, hover `text-cyan-400`

## Do's and Don'ts

### Do:
- **Do** use `Fira Code` for technical tags, dorks, URLs, and code snippets.
- **Do** enforce a glowing focus ring on all interactive controls (`focus-ring`).
- **Do** use subtle `translateY(-2px)` micro-elevation on hover for tool cards.
- **Do** maintain high contrast ratio for body text against dark slate backgrounds.

### Don't:
- **Don't** use solid high-contrast white backgrounds for cards in dark mode.
- **Don't** apply cyan accent gradients to plain body text or secondary paragraph copy.
- **Don't** use heavy black drop-shadows; prefer translucent glass borders and subtle tonal shifts.
- **Don't** mix unstyled sans-serif fonts in metadata tags.
