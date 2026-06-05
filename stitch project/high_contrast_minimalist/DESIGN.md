---
name: High-Contrast Minimalist
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#494454'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#7b7486'
  outline-variant: '#cbc3d7'
  surface-tint: '#6d3bd7'
  primary: '#6b38d4'
  on-primary: '#ffffff'
  primary-container: '#8455ef'
  on-primary-container: '#fffbff'
  inverse-primary: '#d0bcff'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e2'
  on-secondary-container: '#646464'
  tertiary: '#855000'
  on-tertiary: '#ffffff'
  tertiary-container: '#a76500'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#ffdcbb'
  tertiary-fixed-dim: '#ffb869'
  on-tertiary-fixed: '#2c1700'
  on-tertiary-fixed-variant: '#673d00'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  surface-subtle: '#F2F2F2'
  border-default: '#000000'
  text-muted: '#666666'
typography:
  headline-xl:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  button:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is built on a foundation of clarity and efficiency, designed for a fast-paced ticketing environment. It prioritizes a "content-first" approach, utilizing a strict minimalist aesthetic to eliminate cognitive load. By stripping away decorative elements, the system ensures that the event discovery and checkout processes are frictionless.

The visual language is professional and direct, characterized by sharp edges, generous whitespace, and a stark monochromatic base. The style leans into **Minimalism** with a touch of **Brutalism**, specifically through the use of high-contrast boundaries and a lack of soft shadows, creating a UI that feels reliable, contemporary, and purposefully unrefined.

## Colors
The palette is dominated by a high-contrast interaction between absolute black and white. **#8B5CF6 (Vibrant Purple)** is reserved exclusively for high-priority calls to action, active states, and successful feedback loops, ensuring these elements command immediate attention.

- **Primary:** Used for "Buy Tickets" buttons, active navigation indicators, and primary branding.
- **Neutral:** White is the primary background color to maximize "breathing room." Black is used for all structural borders and primary headings.
- **Surface:** A very light gray (#F2F2F2) is used sparingly for secondary containers or table headers to provide subtle grouping without introducing heavy shadows.

## Typography
This design system utilizes **Hanken Grotesk** for all roles to maintain a unified, modern, and highly legible appearance. The type hierarchy relies on significant weight variations (ExtraBold for titles vs. Regular for body) to guide the eye.

Large headlines use tight tracking and leading to create a dense, "news-like" impact. Body text is set with generous line height to ensure readability for event descriptions and terms of service. Labels use uppercase styling to differentiate metadata (like dates or ticket types) from narrative text.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop, centered with a maximum width of 1200px. A 12-column system is used to organize event cards and information blocks. 

- **Mobile:** Single column with 16px side margins. Cards span the full width of the container.
- **Desktop:** 12-column grid with 24px gutters. Event cards typically span 4 columns (3 per row) or 3 columns (4 per row) for denser layouts.
- **Vertical Rhythm:** Elements are spaced using an 8px base unit. Section headers always have at least 64px of top margin to maintain a clean, airy feel.

## Elevation & Depth
In line with the minimalist and sharp-bordered philosophy, this design system **eschews shadows** entirely. Depth is achieved through:

1.  **Bold Outlines:** Elements like cards and inputs are defined by 1px or 2px solid black borders.
2.  **Color Blocking:** Information is separated by solid fills of white or light gray.
3.  **Hard Layering:** Modals and dropdowns do not float with shadows; they are instead encased in thick black borders (#000000), creating a "pop-out" effect similar to physical paper layering.

## Shapes
The shape language is strictly **Sharp (0)**. There are no rounded corners in the design system. This reinforces the professional, direct, and architectural vibe of the platform. Buttons, input fields, cards, and tags all feature 90-degree corners.

## Components
- **Buttons:** Primary buttons are solid purple (#8B5CF6) with white text. Secondary buttons are white with a 2px black border and black text. All buttons use sharp corners and bold, capitalized text for a high-action feel.
- **Event Cards:** Defined by a 1px black border. Images should be full-bleed at the top of the card. Content is separated by a 1px horizontal internal divider.
- **Input Fields:** 1px black border that increases to 2px on focus. No shadows. Placeholder text uses #666666.
- **Chips/Tags:** Small rectangular boxes with a black border and light gray background. Used for categories like "Music," "Workshop," or "Online."
- **Checkboxes/Radios:** Square-only designs. When selected, they fill with absolute black or the primary purple, maintaining the geometric theme.
- **Progress Bar:** For the checkout flow, use a thick, flat bar. The background is #F2F2F2 and the progress fill is #8B5CF6.