---
name: High-Contrast Minimalist Dark
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f22'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#cebdff'
  on-tertiary: '#381385'
  tertiary-container: '#9b7fed'
  on-tertiary-container: '#31057e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e8ddff'
  tertiary-fixed-dim: '#cebdff'
  on-tertiary-fixed: '#21005e'
  on-tertiary-fixed-variant: '#4f319c'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  headline-xl:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.08em
  headline-xl-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
  max-width: 1200px
---

## Brand & Style

The design system is defined by a rigorous, high-contrast dark aesthetic that prioritizes content clarity and functional elegance. It targets power users and professionals who require a focused environment free from visual clutter. 

The style combines **Minimalism** with **High-Contrast** elements. It utilizes a deep black foundation to eliminate distractions, punctuated by a singular vibrant accent. The emotional response is one of precision, sophistication, and modern authority. Visual interest is generated through crisp geometry, intentional whitespace (even in dark mode), and sharp typographic hierarchy rather than decorative flourishes.

## Colors

The palette is anchored by "Absolute Black" for the canvas to maximize the luminance of the Hanken Grotesk typography. The primary accent, a vibrant purple (#8b5cf6), is used sparingly for interactive elements and critical focus points to maintain its impact.

Secondary surfaces use deep greys to create a subtle sense of depth without breaking the minimalist aesthetic. High-contrast white is reserved for primary text, while muted greys are used for secondary information to establish a clear visual hierarchy.

## Typography

Hanken Grotesk is the sole typeface, chosen for its geometric purity and exceptional legibility in dark environments. The typographic system relies on significant weight contrast—pairing bold, tight-tracked headlines with light, spacious body text.

To maintain a "modern" feel, large headlines use slightly negative letter spacing. Labels are always uppercase with increased tracking to ensure they remain readable against deep backgrounds. Line heights are generous to prevent text from feeling cramped in a high-contrast setting.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model for desktop and a **Fluid Grid** for mobile. The layout is structured on an 8px base unit to ensure geometric alignment across all components.

**Desktop (1200px+):** A 12-column grid with 24px gutters and 32px outer margins. Content is centered with ample whitespace to frame the UI.
**Tablet (768px - 1199px):** An 8-column fluid grid. Margins reduce to 24px.
**Mobile (< 767px):** A 4-column fluid grid. Margins reduce to 16px. Vertical rhythm is tightened, and large display type scales down to the mobile variants defined in the typography section.

## Elevation & Depth

In a high-contrast minimalist dark mode, depth is communicated through **Tonal Layering** and **Low-Contrast Outlines** rather than traditional shadows. 

Shadows are avoided to maintain the "flat" geometric aesthetic. Instead, higher-level surfaces (like modals or popovers) are represented by lighter shades of grey (#18181b) and defined by a subtle 1px border (#27272a). This creates a "stacked" paper effect. Background blurs may be used for ephemeral overlays to maintain context while ensuring the foreground content remains the absolute focus.

## Shapes

The shape language is strictly geometric. A "Soft" roundedness level (4px) is applied to most components to take the edge off the high-contrast visuals without losing the structural, architectural feel of the design system. 

Buttons and input fields use the base 4px radius. Larger containers, such as cards, may use the `rounded-lg` (8px) token. This subtle rounding provides a modern touch that balances the "brutal" nature of the black-and-white color scheme.

## Components

**Buttons:** 
- Primary: Solid #8b5cf6 with white text. No gradient. 
- Secondary: 1px white border with transparent background.
- Ghost: Transparent background, white text, appearing only on hover with a subtle grey fill.

**Input Fields:** 
Dark grey background (#09090b) with a 1px border (#27272a). On focus, the border changes to the primary purple accent, and the label remains high-contrast white.

**Cards:** 
Constructed using the `surface_card` fill with a `border_subtle` outline. There is no drop shadow. Content within cards follows the standard 24px internal padding.

**Chips/Tags:** 
Small, rectangular shapes with 4px radius. Use a dark grey fill with white label-sm typography. Active states use the primary purple.

**Checkboxes & Radios:** 
Strictly geometric. Checkboxes are square; radios are circles. When active, they are filled with the primary purple and contain a white icon or dot.

**Lists:** 
Separated by thin 1px lines (#18181b). Interactive list items should have a clear hover state using a slight increase in surface brightness.