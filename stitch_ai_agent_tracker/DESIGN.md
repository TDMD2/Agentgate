---
name: Monochrome Governance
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
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5e66'
  on-secondary: '#ffffff'
  secondary-container: '#e3e1ec'
  on-secondary-container: '#63646c'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1e'
  on-tertiary-container: '#838487'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e3e1ec'
  secondary-fixed-dim: '#c6c5cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#46464e'
  tertiary-fixed: '#e2e2e5'
  tertiary-fixed-dim: '#c6c6c9'
  on-tertiary-fixed: '#1a1c1e'
  on-tertiary-fixed-variant: '#454749'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

The design system adopts a strictly professional, high-end corporate aesthetic centered on clarity, authority, and structural precision. By stripping away all saturated color, the UI shifts focus entirely toward content hierarchy and functional governance. 

The style is **Minimalist-Modern**, leaning into architectural layouts and high-contrast visuals. It evokes an emotional response of objectivity and serious intent, suitable for high-stakes decision-making and systemic oversight. The atmosphere is quiet, deliberate, and premium, utilizing whitespace not just as a gap, but as a structural tool to separate complex data sets.

## Colors

The palette is strictly achromatic, relying on value rather than hue to establish visual weight. 

- **Primary:** Deep Black (#000000) used for core branding, primary action buttons, and headings.
- **Secondary:** Medium Gray (#71717A) for secondary text, icons, and non-critical interactive states.
- **Tertiary:** Soft Gray (#E4E4E7) for subtle borders, dividers, and disabled states.
- **Surface:** Pure White (#FFFFFF) for the primary canvas to maximize contrast and legibility.

Avoid all use of blues, purples, or greens. For semantic states (success, error, warning), use iconography and weight (e.g., thick black borders for errors, light gray fills for success) rather than color shifts.

## Typography

This design system utilizes the **Geist** typeface exclusively to maintain a technical, developer-centric, yet premium feel. Typography is the primary driver of hierarchy in this monochrome environment.

- **Headlines:** Use heavy weights (600-700) with tight letter spacing to create "anchors" on the page.
- **Body Text:** Standardized at 400 weight for maximum readability. 
- **Labels:** Utilized for metadata and small UI elements. The `label-sm` role should often be rendered in uppercase to differentiate it from body copy.
- **Mobile scaling:** For screens smaller than 768px, `display-lg` should scale down to 32px to ensure titles remain within the viewport bounds.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a maximum container width of 1280px. A strict 8px base unit (the "spacing rhythm") governs all margins and padding.

- **Desktop:** 12-column grid with 24px gutters. Use wide 40px outer margins to give the content a "gallery" feel.
- **Tablet:** 8-column grid with 20px gutters. 
- **Mobile:** 4-column grid. Margins shrink to 16px to maximize horizontal space.

Elements should be aligned to the grid edges to reinforce the "Synthetic Governance" feel of order and systemic structure. Use vertical spacing generously to separate distinct modules.

## Elevation & Depth

In a monochrome system, depth is achieved through **Tonal Layering** and **Sharp Outlines** rather than heavy shadows.

- **Level 0 (Background):** Pure white (#FFFFFF).
- **Level 1 (Cards/Containers):** Pure white surface with a 1px solid border of Tertiary Gray (#E4E4E7).
- **Level 2 (Dropdowns/Modals):** Pure white surface with a slightly darker 1px border (#D4D4D8) and a very subtle, tight ambient shadow (0px 4px 12px rgba(0,0,0,0.05)).
- **Interactions:** On hover, borders should transition from Tertiary Gray to Primary Black to indicate focus without changing the layout.

## Shapes

The design system uses a consistent **Rounded** (8px) radius for all standard UI elements. This "Round Eight" approach softens the high-contrast monochrome palette, preventing the UI from feeling too aggressive or "brutalist."

- **Small elements (Checkboxes):** 4px (Soft).
- **Standard elements (Buttons, Cards, Inputs):** 8px (Rounded).
- **Large containers (Modals):** 12px (Rounded-lg).
- **Special elements (Search Bars, Tags):** Full pill-shape where appropriate for distinct visual grouping.

## Components

### Buttons
- **Primary:** Solid Black background, White text. No border.
- **Secondary:** White background, Black text, 1px Gray (#E4E4E7) border.
- **Ghost:** Transparent background, Black text. Subtle gray background on hover.

### Input Fields
- White background with a 1px Gray (#E4E4E7) border. On focus, the border turns Solid Black. Placeholders should be in Secondary Gray.

### Cards
- White background, 1px Gray border, 8px corner radius. Use `label-sm` for card categories or timestamps located at the top of the card.

### Badges/Chips
- **Neutral:** Light gray fill (#F4F4F5) with Black text. 
- **Active:** Solid Black fill with White text. Use for active filters or status indicators.

### Lists
- Separated by 1px Tertiary Gray horizontal dividers. High-contrast hover states (very light gray background) to help users track their cursor in dense data tables.

### Governance Specifics
- **Status Indicators:** Since no color is used, "Active" status is shown by a solid black dot, and "Inactive" by a hollow circle. 
- **Data Visualizations:** Use patterns (dots, lines, solids) and grayscale shades to differentiate chart segments.