---
name: KENDO FARM
description: Warm, farm-rooted storefront and inventory dashboard for fresh hydroponic vegetables.
colors:
  harvest-canvas: "#f6f2e8"
  leaf-ink: "#16352a"
  forest: "#174e3a"
  forest-deep: "#133c2e"
  forest-shadow: "#0d2f25"
  cream-panel: "#fffef8"
  cream-panel-soft: "#fcfdf3"
  sage-surface: "#eaf0d8"
  sage-muted: "#edf0df"
  sage-border: "#d9dec5"
  sage-border-soft: "#dce5c4"
  muted-copy: "#596b5e"
  strong-copy: "#315546"
  leaf: "#d9f99d"
  leaf-soft: "#dcf7ae"
  leaf-bright: "#ecffad"
  olive: "#4c7437"
  line-green: "#1aab59"
  line-green-hover: "#25ae57"
  success-bg: "#eaf7d2"
  success-ink: "#46753d"
  danger: "#ba3424"
  danger-ink: "#9b4a3d"
  danger-bg: "#f1e7e1"
  warning: "#a66b16"
  warning-bg: "#fff9e9"
  accent-pink: "#fecdd3"
  accent-amber: "#fde68a"
  accent-green: "#bbf7d0"
typography:
  display:
    fontFamily: "Arial, Noto Sans Thai, Tahoma, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.05em"
  body:
    fontFamily: "Arial, Noto Sans Thai, Tahoma, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Arial, Noto Sans Thai, Tahoma, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  control: "0.75rem"
  card: "1.5rem"
  panel: "1.75rem"
spacing:
  compact: "0.5rem"
  control: "0.75rem"
  standard: "1rem"
  section: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "#f6f9e8"
    rounded: "{rounded.control}"
    height: "2.75rem"
  card-product:
    backgroundColor: "{colors.cream-panel}"
    textColor: "{colors.leaf-ink}"
    rounded: "{rounded.card}"
    padding: "1.25rem"
---

# Design System: KENDO FARM

## Overview

**Creative North Star: “Harvest in the Greenhouse.”** The interface carries the warmth of a small hydroponic farm into a practical shop and inventory tool. Cream surfaces make the vegetables and their photography feel at home; deep greens anchor navigation and primary actions, while leaf tones signal freshness and availability.

The storefront is the persuasive surface: welcoming, image-led, and easy to scan before a customer contacts the farm. The admin is an operate surface: familiar forms, clear inventory states, and restrained accents that keep editing tasks legible. Thai and English share the same visual system.

**Key Characteristics:**

- Warm cream backgrounds with deep leafy text and forest-green actions.
- Fresh leaf accents reserved for selection, status, and small highlights.
- Rounded cards and controls with clear borders and soft depth.

## Colors

The palette pairs a warm harvest canvas with forest ink; olive and leaf greens carry status and action, while pink and amber accents distinguish produce cards without changing the core brand.

### Primary

- **Harvest Canvas** (`#f6f2e8`): Main page background; keeps long browsing comfortable.
- **Leaf Ink** (`#16352a`): Default high-contrast text on light surfaces.
- **Forest** (`#174e3a`): Primary buttons, admin header, and strong farm identity.
- **Forest Deep** (`#133c2e`): Storefront hero backing.
- **Forest Shadow** (`#0d2f25`): Dark translucent overlays behind controls on photography.
- **Cream Panel** (`#fffef8`) and **Cream Panel Soft** (`#fcfdf3`): Cards, forms, and grouped content.

### Secondary

- **Sage Surface** (`#eaf0d8`) and **Sage Muted** (`#edf0df`): Secondary panels and quiet form areas.
- **Sage Border** (`#d9dec5`) and **Sage Border Soft** (`#dce5c4`): Dividers and card outlines.
- **Muted Copy** (`#596b5e`) and **Strong Copy** (`#315546`): Supporting text and emphasized labels with readable contrast on the warm canvas.
- **Olive** (`#4c7437`): Section labels and restrained supporting actions.

### Tertiary

- **Leaf** (`#d9f99d`), **Leaf Soft** (`#dcf7ae`), and **Leaf Bright** (`#ecffad`): Freshness accents, selected language, and small decorative marks.
- **Line Green** (`#1aab59`) with **Line Green Hover** (`#25ae57`): Contact actions that open LINE. Pair both states with Forest Shadow text for readable contrast.
- **Accent Pink** (`#fecdd3`), **Accent Amber** (`#fde68a`), and **Accent Green** (`#bbf7d0`): Rotating produce-card accents only.

### Neutral

- **Success** uses `#eaf7d2` with `#46753d` for available inventory.
- **Danger** uses `#ba3424` and `#9b4a3d`, with `#f1e7e1` as the quiet background for unavailable stock or destructive actions.
- **Warning** uses `#a66b16` on `#fff9e9` for configuration notices.

**The Harvest Hierarchy Rule.** Forest green owns primary actions; leaf green marks freshness and selection; semantic red and amber are reserved for destructive and warning states.

## Typography

**Display / Body / Label Fonts:** Arial with Noto Sans Thai and Tahoma fallbacks. The system uses a familiar sans-serif voice so Thai and English remain readable across the storefront and admin.

### Hierarchy

- **Display** (900, up to 4.5rem, tight line-height and tracking): Storefront hero headline.
- **Headline** (900, 2rem–3rem): Main section and admin page headings.
- **Title** (900, 1.25rem–1.5rem): Product names and panel titles.
- **Body** (400, 0.875rem–1rem, relaxed line-height): Product descriptions and guidance.
- **Label** (700, 0.75rem–0.875rem): Form labels, inventory states, and supporting metadata.

## Layout

The storefront uses a centered content frame up to 90rem wide, a one-column product list on narrow screens, two columns from the small breakpoint, and four columns on wide screens. Admin stacks inventory and settings on narrow viewports and places them side by side on wide screens. Forms become two columns at medium widths. Common spacing follows 0.5rem, 0.75rem, 1rem, 1.25rem, and 2rem steps.

## Elevation & Depth

Cards use soft, low-contrast shadows over warm neutral surfaces; primary hero imagery uses dark overlays for text contrast. **Shadow Vocabulary:** low card shadow `0 8px 24px rgba(27,62,46,.06)`; elevated hover shadow `0 18px 36px rgba(27,62,46,.14)`; admin panel shadow `0 16px 40px rgba(27,62,46,.1)`.

## Shapes

Controls use gently rounded corners (12px), product cards use larger rounded corners (24px), and major feature panels use 28px corners. Borders are full, thin, and sage-toned; images clip to the card's top corners.

## Components

- **Buttons:** Forest for primary actions, LINE green for contact, outlined cream/sage for secondary actions. Keep a visible keyboard focus ring and disabled state.
- **Product cards:** Cream surface, sage border, rounded image header, legible product details, and a full-width contact action.
- **Inputs:** Familiar bordered fields with clear labels, muted placeholder text, and primary-colored focus rings.
- **Inventory chips:** Pale success green for visible stock; muted warm red for zero-stock items hidden from the storefront.
- **Navigation:** The storefront overlays compact language controls on photography; Admin uses a solid forest header with locale controls and sign-out.
- **Crop preview:** The admin crop dialog previews the product card with the same image framing and color roles as the storefront.

## Do's and Don'ts

### Do:

- **Do** use the named `--farm-*` variables from `site/frontend/styles/globals.css` for brand and semantic colors.
- **Do** keep Forest (`#174e3a`) for primary actions and Line Green (`#1aab59`) for LINE contact actions.
- **Do** keep body copy on cream or sage surfaces in Leaf Ink or Muted Copy.
- **Do** preserve the Thai/English typography fallbacks and existing responsive structure.

### Don't:

- **Don't** introduce new one-off hex values for colors already represented by a farm token.
- **Don't** use leaf-bright accents for large surfaces or long text.
- **Don't** use red or amber as decorative accents; reserve them for semantic states.
- **Don't** rely on hover alone to communicate an action or state.
