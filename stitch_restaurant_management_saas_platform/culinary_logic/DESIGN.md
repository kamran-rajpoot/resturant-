---
name: Culinary Logic
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#594139'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#8d7168'
  outline-variant: '#e1bfb5'
  surface-tint: '#ab3500'
  primary: '#ab3500'
  on-primary: '#ffffff'
  primary-container: '#ff6b35'
  on-primary-container: '#5f1900'
  inverse-primary: '#ffb59d'
  secondary: '#b7102a'
  on-secondary: '#ffffff'
  secondary-container: '#db313f'
  on-secondary-container: '#fffbff'
  tertiary: '#006a60'
  on-tertiary: '#ffffff'
  tertiary-container: '#3caa9c'
  on-tertiary-container: '#003933'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#ffb59d'
  on-primary-fixed: '#390c00'
  on-primary-fixed-variant: '#832600'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b1'
  on-secondary-fixed: '#410007'
  on-secondary-fixed-variant: '#92001c'
  tertiary-fixed: '#8cf5e4'
  tertiary-fixed-dim: '#6fd8c8'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005048'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
  surface-cream: '#FFF8F0'
  surface-base: '#FFFFFF'
  border-muted: '#E5E5E5'
  navy-dark: '#2E3B4E'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin: 24px
  gutter: 16px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
  section-gap: 48px
---

## Brand & Style

This design system is engineered for the high-velocity environment of restaurant management, balancing operational efficiency with a warm, hospitality-driven aesthetic. The personality is **professional yet appetizing**, bridging the gap between a rigorous enterprise tool and a consumer-facing food experience.

The design style follows a **Modern Corporate** approach with **Tactile/Soft-SaaS** influences. It utilizes generous whitespace to reduce cognitive load for busy kitchen staff and managers, while employing soft rounded corners and "tasty" accent colors to maintain a friendly, approachable atmosphere. The visual language is conversion-oriented, ensuring that critical actions—like processing orders or managing menus—are intuitive and high-contrast.

## Colors

The palette is anchored by a high-energy **warm orange** (Primary), designed to stimulate appetite and signal primary actions. This is supported by a **deep red** (Secondary) for critical alerts and branding accents, and a **teal-green** (Tertiary) for success states and financial growth indicators.

The background system uses a tiered approach: `#FFFFFF` for primary cards and content areas, and a soft `#FFF8F0` cream for global backgrounds to reduce eye strain. Charcoal is used for text to maintain high legibility without the harshness of pure black. The `#2E3B4E` navy from the reference guide is reserved for sidebar navigation to provide a grounded, professional structure.

## Typography

The typography system pairs **Plus Jakarta Sans** for headings with **Inter** for body and interface text. Plus Jakarta Sans provides a friendly, contemporary geometric feel that aligns with the food industry’s welcoming nature. Inter is utilized for its exceptional legibility in data-dense environments like order lists and inventory tables.

Headlines use a bold weight to establish clear hierarchy. For mobile devices, larger headlines scale down to ensure content remains above the fold. Labels use slightly increased letter spacing and a medium-to-bold weight to ensure clarity on smaller UI elements like chips and buttons.

## Layout & Spacing

This design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile. Layouts are built on an 8px rhythmic scale to ensure consistent vertical harmony.

- **Desktop:** 12 columns, 24px margins, 16px gutters. Max content width of 1440px.
- **Tablet:** 8 columns, 24px margins, 16px gutters.
- **Mobile:** 4 columns, 16px margins, 12px gutters.

Whitespace is used aggressively to separate functional zones (e.g., separating the active order queue from the menu management sidebar). Section gaps of 48px provide breathing room between major dashboard modules.

## Elevation & Depth

Visual hierarchy is primarily established through **Tonal Layering** and **Soft Ambient Shadows**. The design system avoids harsh borders in favor of depth-based separation.

- **Level 0 (Background):** Used for the main canvas, typically `surface-cream`.
- **Level 1 (Cards):** Primary content containers using `surface-base` with a subtle 1px border (`border-muted`) and no shadow.
- **Level 2 (Interactive):** Elements like active order cards or hovered buttons use a soft, diffused shadow (12px blur, 10% opacity, tinted with the primary orange) to suggest "lift."
- **Level 3 (Overlays):** Modals and dropdowns use a high-diffusion shadow (24px blur, 15% opacity) and a slight backdrop blur to maintain focus on the task at hand.

## Shapes

The shape language is defined by a **Rounded** (16px / 1rem) standard. This radius is applied to all primary cards and containers to evoke a sense of friendliness and modern SaaS design.

Smaller elements like buttons and input fields follow a 0.5rem (8px) radius, while tags and status indicators are fully rounded (pill-shaped) to distinguish them from interactive buttons. This variation helps users quickly categorize elements by their silhouette.

## Components

### Buttons
Primary buttons use the orange accent with white text and a subtle 2px bottom "press" shadow. Secondary buttons use an outline style with the primary color for the border and text. All buttons feature a 0.5rem radius.

### Input Fields
Inputs are styled with a `surface-base` background and a 1px `border-muted`. On focus, the border transitions to the primary orange with a soft 4px outer glow. Labels are placed above the field in `label-md` Inter.

### Cards
The centerpiece of the platform. Cards use a 16px radius, `surface-base` background, and a 1px border. For "Live Orders," cards can include a colored top-border (teal for ready, red for urgent) to provide immediate status recognition.

### Chips & Status Indicators
Status chips use a "light" version of their representative color (e.g., success chips have a pale teal background with dark teal text) and are always pill-shaped to denote non-interactivity.

### Icons
Use a consistent **Outline Style** with a 2px stroke width. Icons should be monochrome (charcoal) unless used as an indicator (e.g., a red trash icon or a teal checkmark). This maintains a clean, professional aesthetic that doesn't compete with food photography.

### Lists & Tables
Data tables use `surface-base` with alternating row stripes in `surface-cream` for high readability. Row heights are generous (min-height 56px) to ensure touch-friendliness for tablet users in kitchen environments.