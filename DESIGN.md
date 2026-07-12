---
name: Achromatic Noir
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#2d1516'
  on-tertiary-container: '#a07b7b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdada'
  tertiary-fixed-dim: '#e7bcbc'
  on-tertiary-fixed: '#2d1516'
  on-tertiary-fixed-variant: '#5d3f3f'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-xl:
    fontFamily: Hanken Grotesk
    fontSize: 120px
    fontWeight: '800'
    lineHeight: 110px
    letterSpacing: -0.04em
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 80px
    fontWeight: '800'
    lineHeight: 84px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
spacing:
  margin-desktop: 80px
  margin-mobile: 24px
  gutter: 32px
  section-gap: 160px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 40px
---

## Brand & Style
The design system is built for a premium personal portfolio that balances brutalist confidence with minimalist restraint. It targets a high-end creative and professional audience, evoking an emotional response of authority, precision, and avant-garde sophistication.

The visual style is a hybrid of **Minimalism** and **High-Contrast Bold**. It relies on extreme typographic scales, a restricted achromatic palette, and expansive whitespace to frame high-quality imagery. Interactive elements introduce a layer of "digital tactile" feedback—sophisticated blurs and physics-based motion—that prevents the starkness from feeling cold. The goal is to make the content feel "curated" rather than just "displayed."

## Colors
The palette is intentionally severe to maximize visual impact.
- **Primary (Deep Black):** Used for all primary text, heavy borders, and solid backgrounds in dark-mode sections.
- **Secondary (Stark White):** The core canvas color. It should feel expansive, used to drive focus toward imagery and type.
- **Tertiary (Blush Pink):** A "soft power" accent. Use this sparingly for interactive highlights, custom cursors, or subtle background washes to soften the high-contrast edges.
- **Neutral:** A slightly lifted black used for deep-layered depth and secondary UI elements to maintain legibility against absolute black.

## Typography
Typography is the primary decorative element of this design system. 
- **Headlines:** Use Hanken Grotesk at massive scales. Kerning should be tight (optical) to create a "block" feel. 
- **Body:** Inter provides a functional, neutral counterpoint to the aggressive headlines, ensuring long-form case studies remain readable.
- **Labels:** JetBrains Mono is used for technical metadata (dates, categories, project stats) to inject a subtle "work-in-progress" or architectural vibe.
- **Scaling:** On mobile, reduce `display` sizes aggressively but maintain the heavy weight to preserve the brand's "bold" personality.

## Layout & Spacing
The layout follows a strict **12-column fluid grid** for desktop and a **4-column grid** for mobile. 
- **Whitespace:** Use the `section-gap` variable to separate major narrative blocks. Do not fear "empty" space; it is used here as a luxury signifier.
- **Alignment:** Content should alternate between standard grid-aligned containers and "break-out" elements (like full-width imagery) to create a dynamic scrolling rhythm.
- **Interactive Layers:** Large-scale imagery should use `parallax` effects or "sticky" positioning to reveal content behind or over high-quality visuals.

## Elevation & Depth
This design system avoids traditional shadows in favor of **structural depth** and **tonal layering**.
- **Surface Transitions:** Depth is created by transitioning from a White background to a Black background (and vice-versa) during scroll.
- **Borders:** Use 1px or 2px solid primary-color lines to separate content instead of shadows. This maintains the "clean/sharp" minimalist aesthetic.
- **Micro-interactivity:** Use the Blush Pink color as a background "glow" or a backdrop blur for navigation menus that overlay content.
- **Glassmorphism:** Reserved exclusively for navigation bars and floating "action" elements (like a "Back to Top" button), using a high-saturation background blur with a subtle white border.

## Shapes
The shape language is **Sharp (0)**. Everything—from image containers to buttons—uses 90-degree angles. This reinforces the professional, architectural tone of the portfolio. The only exceptions are circular "floating" interactive elements (like a custom mouse cursor or a "Drag to View" indicator) which should be perfect circles to create a clear visual distinction between static layout and interactive tools.

## Components
- **Buttons:** Large, rectangular blocks. Primary buttons are solid Black with White text; secondary buttons are transparent with a 2px Black border. Hover states should invert colors or fill with Blush Pink.
- **Cards:** No shadows or borders by default. Use a "full-bleed" image approach where the typography sits directly beneath the image or overlays on hover.
- **Input Fields:** Minimalist "bottom-border only" style. The label should use the `label-mono` token and sit above the line.
- **Chips/Tags:** Small rectangular boxes using `label-mono` type, with a 1px border.
- **Custom Cursor:** A medium-sized circle in Blush Pink (#F9CDCD) that expands or changes text (e.g., "VIEW") when hovering over clickable images.
- **Lists:** Use heavy horizontal rules (2px) to separate list items in "Services" or "Experience" sections, creating a strong horizontal rhythm.