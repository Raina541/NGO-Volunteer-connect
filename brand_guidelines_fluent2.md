# Brand Guidelines — Fluent 2 Web Design System
### For Anti Gravity UI Enhancement Team

---

> **Design System:** Microsoft Fluent 2 Web (v9)
> **Reference Source:** Fluent 2 Web Component Library + Official Token Specs
> **Purpose:** Complete UI enhancement, styling, and consistency guidelines

---

## 1. Overview & Design Philosophy

This project follows the **Fluent 2 Web** design system — Microsoft's modern design language for web applications. The philosophy prioritises:

- **Clarity** — clean layouts with consistent visual hierarchy
- **Accessibility** — all interactive states (hover, pressed, focus, disabled, selected) must be implemented
- **Cognitive efficiency** — reduce user effort through predictable patterns
- **Token-first** — never hardcode hex values or pixel sizes; always reference design tokens

---

## 2. Color Palette

Fluent 2 defines three palettes: **Neutral**, **Brand**, and **Status/Semantic**.
All values below are the resolved light-mode hex equivalents of Fluent 2 global tokens.

---

### 2.1 Brand Colors (Primary)

The Fluent brand palette is built around **Microsoft Blue (#0078D4)**.

| Token | Hex | Usage |
|---|---|---|
| `colorBrandBackground` | `#0078D4` | Primary CTA, active states |
| `colorBrandBackgroundHover` | `#106EBE` | Hover on primary buttons |
| `colorBrandBackgroundPressed` | `#005A9E` | Pressed primary button |
| `colorBrandBackgroundSelected` | `#0078D4` | Selected item background |
| `colorBrandForeground1` | `#0078D4` | Brand-coloured text/icons |
| `colorBrandForeground2` | `#106EBE` | Secondary brand text |
| `colorBrandForegroundLink` | `#106EBE` | Hyperlinks |
| `colorBrandForegroundLinkHover` | `#0078D4` | Link hover |
| `colorBrandStroke1` | `#0078D4` | Brand-coloured borders |
| `colorBrandBackground2` | `#DEECF9` | Light brand tint (backgrounds, badges) |

> **CSS Custom Property:** `--colorBrandBackground: #0078D4;`

---

### 2.2 Neutral Colors (Surfaces & Text)

| Token | Light Hex | Dark Hex | Usage |
|---|---|---|---|
| `colorNeutralForeground1` | `#242424` | `#FFFFFF` | Primary body text |
| `colorNeutralForeground2` | `#424242` | `#D6D6D6` | Secondary text, labels |
| `colorNeutralForeground3` | `#616161` | `#ADADAD` | Placeholder, caption text |
| `colorNeutralForeground4` | `#707070` | `#999999` | Disabled-adjacent text |
| `colorNeutralForegroundDisabled` | `#BDBDBD` | `#5C5C5C` | Disabled text |
| `colorNeutralBackground1` | `#FFFFFF` | `#292929` | Default page/card surface |
| `colorNeutralBackground2` | `#FAFAFA` | `#1F1F1F` | Secondary surface |
| `colorNeutralBackground3` | `#F5F5F5` | `#141414` | Tertiary surface, striped rows |
| `colorNeutralBackground4` | `#F0F0F0` | `#0A0A0A` | Deepest inset surface |
| `colorNeutralBackground5` | `#EBEBEB` | `#000000` | Canvas / page background |
| `colorNeutralBackground6` | `#E6E6E6` | `#333333` | Scrollbar track, ruler |
| `colorNeutralBackgroundDisabled` | `#F0F0F0` | `#141414` | Disabled element fill |
| `colorNeutralBackgroundInverted` | `#292929` | `#FFFFFF` | Inverted surfaces (tooltips, dark toasts) |
| `colorNeutralStroke1` | `#D1D1D1` | `#666666` | Default border |
| `colorNeutralStroke2` | `#E0E0E0` | `#525252` | Subtle dividers |
| `colorNeutralStrokeAccessible` | `#616161` | `#ADADAD` | WCAG-accessible border |
| `colorNeutralStrokeDisabled` | `#E0E0E0` | `#424242` | Disabled border |
| `colorNeutralCardBackground` | `#FAFAFA` | `#333333` | Card background |
| `colorNeutralCardBackgroundHover` | `#FFFFFF` | `#3D3D3D` | Card hover background |

---

### 2.3 Status / Semantic Colors

These map to Fluent status tokens. Use for badges, alerts, status indicators, and progress.

#### Danger / Error

| Token | Light Hex | Usage |
|---|---|---|
| `colorStatusDangerBackground1` | `#FDE7E9` | Light danger background |
| `colorStatusDangerBackground2` | `#F9CECD` | Medium danger background |
| `colorStatusDangerBackground3` | `#D13438` | Solid danger fill |
| `colorStatusDangerForeground1` | `#B10E1C` | Danger text |
| `colorStatusDangerBorderActive` | `#D13438` | Danger border |

#### Warning

| Token | Light Hex | Usage |
|---|---|---|
| `colorStatusWarningBackground1` | `#FFF4CE` | Light warning background |
| `colorStatusWarningBackground2` | `#FFE6A0` | Medium warning background |
| `colorStatusWarningBackground3` | `#F7630C` | Solid warning fill |
| `colorStatusWarningForeground1` | `#BC4B09` | Warning text |
| `colorStatusWarningBorderActive` | `#F7630C` | Warning border |

#### Success

| Token | Light Hex | Usage |
|---|---|---|
| `colorStatusSuccessBackground1` | `#DFF6DD` | Light success background |
| `colorStatusSuccessBackground2` | `#9FD89F` | Medium success background |
| `colorStatusSuccessBackground3` | `#107C10` | Solid success fill |
| `colorStatusSuccessForeground1` | `#0E700E` | Success text |
| `colorStatusSuccessBorderActive` | `#107C10` | Success border |

---

### 2.4 Glassmorphism Palette

Use these alpha-channel tokens for glassmorphism / frosted-glass effects:

| Token | Value | Usage |
|---|---|---|
| `colorNeutralBackgroundAlpha` | `rgba(255,255,255,0.50)` | Frosted card surface |
| `colorNeutralBackgroundAlpha2` | `rgba(255,255,255,0.80)` | Frosted panel (denser) |
| `colorNeutralStrokeAlpha` | `rgba(0,0,0,0.05)` | Glass card border |
| `colorBackgroundOverlay` | `rgba(0,0,0,0.40)` | Dialog/drawer overlay |
| `colorSubtleBackgroundLightAlphaHover` | `rgba(255,255,255,0.70)` | Hovered glass element |

> **Implementation note:** Always pair alpha backgrounds with `backdrop-filter: blur(12px–24px)` and a subtle `colorNeutralStroke2` border.

---

## 3. Typography

### 3.1 Font Stack

| Context | Font |
|---|---|
| **Web (primary)** | `'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif` |
| **Monospace / Code** | `'Cascadia Code', 'Cascadia Mono', 'Consolas', 'Courier New', monospace` |
| **Token name** | `fontFamilyBase` / `fontFamilyMonospace` |

> **Web only:** Segoe UI is pre-installed on Windows and available on most platforms. No font import is needed for web apps, but consider a system-ui fallback for non-Windows users.

---

### 3.2 Type Ramp — Size & Weight Tokens

Fluent 2 Web uses a named type ramp. All font sizes are in **px**. Default body text size is **14px**.

| Variant name | Token | Size | Line height | Weight | Weight token |
|---|---|---|---|---|---|
| Display | `fontSizeHero1000` | 68px | 92px | 600 | `fontWeightSemibold` |
| LargeTitle | `fontSizeHero900` | 40px | 52px | 600 | `fontWeightSemibold` |
| Title1 | `fontSizeBase700` | 28px | 36px | 600 | `fontWeightSemibold` |
| Title2 | `fontSizeBase600` | 24px | 32px | 600 | `fontWeightSemibold` |
| Title3 | `fontSizeBase500` | 20px | 28px | 600 | `fontWeightSemibold` |
| Subtitle1 | `fontSizeBase400` | 16px | 22px | 600 | `fontWeightSemibold` |
| Subtitle2 | `fontSizeBase400` | 16px | 22px | 500 | `fontWeightMedium` |
| Body1 | `fontSizeBase300` | 14px | 20px | 400 | `fontWeightRegular` |
| Body1Strong | `fontSizeBase300` | 14px | 20px | 600 | `fontWeightSemibold` |
| Body2 | `fontSizeBase400` | 16px | 22px | 400 | `fontWeightRegular` |
| Caption1 | `fontSizeBase200` | 12px | 16px | 400 | `fontWeightRegular` |
| Caption1Strong | `fontSizeBase200` | 12px | 16px | 600 | `fontWeightSemibold` |
| Caption2 | `fontSizeBase100` | 10px | 14px | 400 | `fontWeightRegular` |

---

### 3.3 Font Weight Tokens

| Token | Value | Usage |
|---|---|---|
| `fontWeightRegular` | 400 | Body text, captions |
| `fontWeightMedium` | 500 | Subtle emphasis, Subtitle2 |
| `fontWeightSemibold` | 600 | Headings, labels, strong text |
| `fontWeightBold` | 700 | Rarely used; reserved for marketing/hero |

---

### 3.4 Font Size Global Tokens (Reference)

| Token | Value |
|---|---|
| `fontSizeBase100` | 10px |
| `fontSizeBase200` | 12px |
| `fontSizeBase300` | 14px ← default body |
| `fontSizeBase400` | 16px |
| `fontSizeBase500` | 20px |
| `fontSizeBase600` | 24px |
| `fontSizeBase700` | 28px |
| `fontSizeHero800` | 32px |
| `fontSizeHero900` | 40px |
| `fontSizeHero1000` | 68px |

---

### 3.5 Typography Guidelines

- **Default to left alignment** for LTR languages
- **Never justify** long blocks of text
- Use **baseline alignment** to distribute vertical space consistently
- Apply `colorNeutralForeground1` for primary text; `colorNeutralForeground3` for captions/placeholders
- Use `colorBrandForeground1` sparingly to give a text element visual prominence
- `Caption2` (10px) is a minimum — do not go smaller

---

## 4. Layout & Spacing

### 4.1 Spacing Scale

Fluent 2 uses a 4px base grid. All spacing values are multiples of 4.

#### Horizontal Spacing Tokens

| Token | Value | Use case |
|---|---|---|
| `spacingHorizontalNone` | 0px | Reset / no gap |
| `spacingHorizontalXXS` | 2px | Tightest inline gap |
| `spacingHorizontalXS` | 4px | Icon-to-text gap |
| `spacingHorizontalSNudge` | 6px | Small nudge |
| `spacingHorizontalS` | 8px | Compact padding (dense rows) |
| `spacingHorizontalMNudge` | 10px | Medium nudge |
| `spacingHorizontalM` | 12px | Default inline gap |
| `spacingHorizontalL` | 16px | Standard padding (buttons, inputs) |
| `spacingHorizontalXL` | 20px | Comfortable padding |
| `spacingHorizontalXXL` | 24px | Card padding |
| `spacingHorizontalXXXL` | 32px | Section gap |

#### Vertical Spacing Tokens (mirror horizontal scale)

| Token | Value |
|---|---|
| `spacingVerticalNone` | 0px |
| `spacingVerticalXXS` | 2px |
| `spacingVerticalXS` | 4px |
| `spacingVerticalSNudge` | 6px |
| `spacingVerticalS` | 8px |
| `spacingVerticalMNudge` | 10px |
| `spacingVerticalM` | 12px |
| `spacingVerticalL` | 16px |
| `spacingVerticalXL` | 20px |
| `spacingVerticalXXL` | 24px |
| `spacingVerticalXXXL` | 32px |

> **Rule:** Always pick a token value. Never use arbitrary pixel amounts. Intermediate values (e.g. 14px, 18px) are not in the scale.

---

### 4.2 Grid Structure

| Breakpoint | Columns | Gutter | Margin |
|---|---|---|---|
| Mobile (< 640px) | 4 | 16px | 16px |
| Tablet (640–1024px) | 8 | 24px | 24px |
| Desktop (1025–1440px) | 12 | 24px | 32px |
| Wide (> 1440px) | 12 | 32px | auto (centred) |

- **Max content width:** 1440px (centred beyond this)
- **Nav sidebar width:** 240px (expanded) / 48px (collapsed/icon-only)
- **Panel / drawer width:** Small = 340px, Medium = 480px, Large = 640px

---

### 4.3 Border Radius Tokens

| Token | Value | Usage |
|---|---|---|
| `borderRadiusNone` | 0px | Square buttons, data grid cells |
| `borderRadiusSmall` | 2px | Tags, badges, small chips |
| `borderRadiusMedium` | 4px | Inputs, checkboxes, default components |
| `borderRadiusLarge` | 6px | Cards, dropdowns, popovers |
| `borderRadiusXLarge` | 8px | Dialogs, drawers, large surfaces |
| `borderRadiusCircular` | 10000px | Avatar, circular buttons, pills |

---

### 4.4 Stroke / Border Width Tokens

| Token | Value | Usage |
|---|---|---|
| `strokeWidthThin` | 1px | Default borders, dividers |
| `strokeWidthThick` | 2px | Focused/active input underline, emphasis |
| `strokeWidthThicker` | 3px | Focus ring (outer) |
| `strokeWidthThickest` | 4px | Strong accent indicators |

---

### 4.5 Elevation / Shadow Tokens

| Token | Shadow | Usage |
|---|---|---|
| `shadow2` | `0 1px 2px rgba(0,0,0,0.14)` | Subtle elevation (hovered rows, chips) |
| `shadow4` | `0 2px 4px rgba(0,0,0,0.14)` | Card rest state |
| `shadow8` | `0 4px 8px rgba(0,0,0,0.14)` | Dropdown menus, popovers |
| `shadow16` | `0 8px 16px rgba(0,0,0,0.14)` | Dialogs, drawers |
| `shadow28` | `0 14px 28px rgba(0,0,0,0.24)` | Contextual menus (high elevation) |
| `shadow64` | `0 32px 64px rgba(0,0,0,0.24)` | Full-screen overlays |

> Brand variants (`shadow2Brand`, etc.) apply a blue-tinted shadow — use for primary CTAs on hover.

---

## 5. Component Guidelines

### 5.1 Buttons

#### Sizing

| Size | Height | Padding (H) | Font size | Token |
|---|---|---|---|---|
| Small | 24px | 8px | 12px | `fontSizeBase200` |
| Medium (default) | 32px | 12px | 14px | `fontSizeBase300` |
| Large | 40px | 16px | 16px | `fontSizeBase400` |

#### Appearance Tokens per Variant

| Variant | Background | Text | Border | Hover BG |
|---|---|---|---|---|
| **Primary** | `colorBrandBackground` (#0078D4) | `#FFFFFF` | none | `colorBrandBackgroundHover` (#106EBE) |
| **Secondary** | `colorNeutralBackground1` | `colorNeutralForeground1` | `colorNeutralStroke1` | `colorNeutralBackground1Hover` |
| **Outline** | transparent | `colorNeutralForeground1` | `colorNeutralStroke1` | `colorNeutralBackground1Hover` |
| **Subtle** | transparent | `colorNeutralForeground2` | none | `colorSubtleBackgroundHover` |
| **Transparent** | transparent | `colorNeutralForeground2` | none | transparent |

#### Shape & Corner Radius

| Shape | `border-radius` Token |
|---|---|
| Rounded (default) | `borderRadiusMedium` (4px) |
| Circular | `borderRadiusCircular` (pill) |
| Square | `borderRadiusNone` (0px) |

#### Focus Ring

All buttons must implement a **2-layer focus ring** on keyboard focus:
- Inner ring: `colorStrokeFocus1` (white in light mode) — `strokeWidthThick` (2px)
- Outer ring: `colorStrokeFocus2` (black in light mode) — `strokeWidthThick` (2px)
- Offset: 2px from element edge

#### Interactive States Summary

| State | Visual change |
|---|---|
| Rest | Default appearance |
| Hover | Background tint (see table above); cursor: pointer |
| Pressed | Darker background (`colorBrandBackgroundPressed`); slight scale down optional |
| Focus | Two-layer focus ring |
| Disabled | `colorNeutralForegroundDisabled` text; `colorNeutralBackgroundDisabled` fill; no pointer events; `opacity: 1` (use token, not opacity) |

---

### 5.2 Input Forms

#### Field Wrapper

Every form input must be wrapped in a **Field** component: label + input + optional helper/error text.

- Label: `Body1Strong` weight, `colorNeutralForeground1`, margin-bottom `spacingVerticalXS` (4px)
- Required marker: `*` in `colorStatusDangerForeground1`
- Info icon: `ⓘ` at 16px, `colorNeutralForeground3`, with a Tooltip

#### Input Sizes

| Size | Height | Font size | Padding (H) |
|---|---|---|---|
| Small | 24px | 12px | `spacingHorizontalS` (8px) |
| Medium (default) | 32px | 14px | `spacingHorizontalM` (12px) |
| Large | 40px | 16px | `spacingHorizontalL` (16px) |

#### Input States

| State | Border | Background |
|---|---|---|
| Rest | `colorNeutralStroke1` (1px, `borderRadiusMedium`) | `colorNeutralBackground1` |
| Hover | `colorNeutralStroke1Hover` | `colorNeutralBackground1Hover` |
| Focus | `colorCompoundBrandStroke` (2px bottom underline) | `colorNeutralBackground1` |
| Error | `colorStatusDangerBorderActive` (full border, 2px) | `colorNeutralBackground1` |
| Disabled | `colorNeutralStrokeDisabled` | `colorNeutralBackgroundDisabled` |

#### Error Text

- Font: `Caption1` (12px), weight 400
- Color: `colorStatusDangerForeground1`
- Icon: ❌ at 12px preceding text
- Margin-top: `spacingVerticalXXS` (2px) below the input

#### Helper Text

- Font: `Caption1` (12px), weight 400
- Color: `colorNeutralForeground3`
- Margin-top: `spacingVerticalXXS` (2px)

---

### 5.3 Cards

#### Default Card

```
background:   colorNeutralCardBackground    (#FAFAFA light / #333333 dark)
border:       1px solid colorNeutralStroke2 (#E0E0E0 light)
border-radius: borderRadiusLarge            (6px)
box-shadow:   shadow4                       (0 2px 4px rgba(0,0,0,0.14))
padding:      spacingVerticalL spacingHorizontalXXL   (16px 24px)
```

#### Card States

| State | Change |
|---|---|
| Rest | Default above |
| Hover | `colorNeutralCardBackgroundHover`; `shadow8` |
| Pressed | `colorNeutralCardBackgroundPressed`; `shadow2` |
| Selected | `colorNeutralCardBackgroundSelected`; left border `4px solid colorBrandBackground` |
| Focused | Focus ring as per button spec |
| Disabled | `colorNeutralCardBackgroundDisabled`; `opacity: 0.5` not recommended — use token-based greying |

#### Card Internal Spacing

- Card header: `spacingVerticalM` (12px) padding-bottom, `Body1Strong` or `Subtitle2` font
- Card body: `Body1` (14px) text
- Card footer (actions): `spacingVerticalL` (16px) margin-top; buttons right-aligned or full-width

---

### 5.4 Tables & DataGrid

#### DataGrid Sizes

| Size | Row height | Font |
|---|---|---|
| Smaller | 28px | `Caption1` (12px) |
| Small | 32px | `Body1` (14px) |
| Medium (default) | 40px | `Body1` (14px) |
| Large | 52px | `Body2` (16px) |

#### Header Row

- Background: `colorNeutralBackground2` (#FAFAFA)
- Border-bottom: `2px solid colorNeutralStroke1`
- Font: `Body1Strong` (14px, weight 600)
- Sort indicator: `colorBrandForeground1` chevron icon

#### Data Rows

| State | Background | Text |
|---|---|---|
| Rest | `colorNeutralBackground1` | `colorNeutralForeground1` |
| Hover | `colorNeutralBackground1Hover` | `colorNeutralForeground1` |
| Selected | `colorNeutralBackground1Selected` | `colorNeutralForeground1` |
| Brand Selected | `colorBrandBackground2` (#DEECF9) | `colorNeutralForeground1` |
| Focus | Focus ring + border on cell | — |

#### Cell Padding

- Horizontal: `spacingHorizontalM` (12px)
- Vertical: `spacingVerticalSNudge` (6px) for small; `spacingVerticalM` (12px) for medium

#### Borders / Dividers

- Row divider: `1px solid colorNeutralStroke2` (subtle)
- Column divider (if used): `1px solid colorNeutralStroke3`
- Checkbox column width: 32px (all sizes)

---

### 5.5 Glassmorphism Elements

Glassmorphism in Fluent 2 uses **alpha-channel tokens** and `backdrop-filter`. Apply to: panels, cards over image backgrounds, overlaid navigation, and hero sections.

#### Standard Glass Card

```css
background:     rgba(255, 255, 255, 0.50);   /* colorNeutralBackgroundAlpha */
backdrop-filter: blur(16px) saturate(180%);
-webkit-backdrop-filter: blur(16px) saturate(180%);
border:         1px solid rgba(255, 255, 255, 0.30); /* colorNeutralStrokeAlpha variant */
border-radius:  borderRadiusXLarge (8px);
box-shadow:     shadow8;
```

#### Dense Glass Panel (sidebars, nav overlays)

```css
background:     rgba(255, 255, 255, 0.80);   /* colorNeutralBackgroundAlpha2 */
backdrop-filter: blur(24px) saturate(200%);
border:         1px solid colorNeutralStroke2;
border-radius:  borderRadiusLarge (6px);
```

#### Inverted / Dark Glass

```css
background:     rgba(0, 0, 0, 0.55);
backdrop-filter: blur(16px);
border:         1px solid rgba(255, 255, 255, 0.12);
border-radius:  borderRadiusXLarge (8px);
color:          colorNeutralForegroundStaticInverted (#FFFFFF);
```

#### Glassmorphism Rules

1. Never layer glass on a flat white background — it needs a textured or coloured surface behind it to produce the effect
2. Maintain **minimum 4.5:1 contrast ratio** for text (WCAG AA) — test with the actual blurred background
3. Limit glass depth to **two layers maximum** (e.g. page → panel → modal is too deep)
4. On mobile: reduce or disable `backdrop-filter` for performance — fall back to `colorNeutralBackgroundAlpha2` solid equivalent
5. Use `colorNeutralStrokeAlpha` for borders on glass — a hard `colorNeutralStroke1` border will look out of place

---

## 6. Interactive States — Universal Rules

All interactive components must implement these states consistently using tokens, not raw values:

| State | Visual treatment | Token examples |
|---|---|---|
| **Rest** | Default, no elevation change | Component defaults |
| **Hover** | Background tint, cursor: pointer | `colorNeutralBackground1Hover`, `colorSubtleBackgroundHover` |
| **Pressed** | Darker/filled fill, no shadow | `colorNeutralBackground1Pressed`, `colorBrandBackgroundPressed` |
| **Selected** | Brand fill or left border accent | `colorNeutralBackground1Selected`, `colorBrandBackground` |
| **Focus** | 2-layer keyboard focus ring | `colorStrokeFocus1` + `colorStrokeFocus2`, `strokeWidthThick` |
| **Disabled** | Token-based grey, no pointer-events | `colorNeutralForegroundDisabled`, `colorNeutralBackgroundDisabled` |

> **Disabled rule:** Never use `opacity` to disable a component. Use the disabled color tokens instead — opacity reduction makes disabled elements inaccessible to screen readers expecting specific contrast ratios.

---

## 7. Motion & Animation

| Token | Value | Use case |
|---|---|---|
| `durationUltraFast` | 50ms | Micro-interactions (icon state swap) |
| `durationFaster` | 100ms | Hover state transitions |
| `durationFast` | 150ms | Most component state changes (default) |
| `durationNormal` | 200ms | Expanding panels, accordion open |
| `durationSlow` | 300ms | Drawers, dialogs entering |
| `durationSlower` | 400ms | Page transitions, large reveals |
| `curveEasyEase` | `cubic-bezier(0.33, 0, 0.67, 1)` | Default enter/exit |
| `curveDecelerateMax` | `cubic-bezier(0.1, 0.9, 0.2, 1)` | Elements entering viewport |
| `curveAccelerateMax` | `cubic-bezier(0.9, 0.1, 1, 0.2)` | Elements exiting viewport |

---

## 8. Component Decision Guide

| Need | Use |
|---|---|
| User must confirm before continuing | **Dialog** |
| Show non-blocking status update | **Toast** |
| Show supplemental contextual info | **Popover** |
| Show plain hover text | **Tooltip** |
| Let user pick one option (collect data) | **Dropdown / Select / Combobox** |
| Let user execute one of several actions | **Menu / Menu Button** |
| Let user navigate between app sections | **Nav** |
| Show location within hierarchy | **Breadcrumb** |
| Load structured content (known layout) | **Skeleton** |
| Show task/upload progress > 1 second | **Progress Bar** |
| Toggle between on/off | **Toggle Button** or **Switch** |
| Select multiple items | **Checkbox** |
| Select one from a group | **Radio** |
| Scan a vertical list of items | **List** |
| Compare structured data in rows/columns | **DataGrid** |

---

## 9. Full Component Library Reference

### 9.1 Accordion
Groups sections of collapsible content. Never put required-task information inside an accordion. Default indicator: chevron (before or after label). Sizes: Small / Medium / Large.

### 9.2 Avatar
Represents a person or group via image, icon, or initials. Supports presence rings (Available, Away, Blocked, Busy, DND, Offline, OOF, Unknown). Sizes: 16–120px. No square shape.

### 9.3 Avatar Group
Multiple avatars in Spread, Stack, or Pie layout. Overflow shown as "+N" counter.

### 9.4 Badge
Visual status indicator near associated content. Variants: Brand, Danger, Warning, Success, Important, Informative, Subtle. Display styles: Filled, Tint, Outline, Subtle.

### 9.5 Breadcrumb
Hierarchy location trail. Last item bolded (current page). Overflow collapses to `···`. Sizes: Small / Medium / Large.

### 9.6 Button & Toggle Button
Triggers actions. Toggle: rest = off, selected = on. Appearances: Primary, Secondary, Outline, Subtle, Transparent. Shapes: Circular, Rounded, Square.

### 9.7 Menu Button / Split Button / Compound Button
Menu Button: dropdown trigger only. Split Button: primary action + secondary dropdown. Compound Button: title + secondary description label.

### 9.8 Card
Information container. Styles: Filled, Flat. Sizes: Small / Medium / Large. States include Draggable.

### 9.9 Carousel
Cycles through content linearly. Nav types: Dots / Image strip. Chevron placement flexible.

### 9.10 Checkbox
Multi-select or single toggle. Requires a submission step (not immediate). Styles: Standard (square), Circular. States: Unchecked, Checked, Indeterminate.

### 9.11 DataGrid
Column/row data optimised for selection and keyboard navigation. Use List for single-column, Table for non-selectable rows.

### 9.12 Dialog
Blocking surface requiring action (40% overlay). Use Toast for non-blocking. Use Popover for supplemental info.

### 9.13 Divider
Section separator. Orientations: Horizontal, Vertical (full or inset). Styles: Default, Subtle, Strong, Brand.

### 9.14 Drawer
Slide-in secondary surface. Types: Overlay, Inline. Sizes: Small / Medium / Large.

### 9.15 Field
Label + form input wrapper. Required = `*`, info = `ⓘ`, error text below.

### 9.16 List
Vertical item stack. Selection: None / Checkmark / Checkbox / Radio. Types: Single-line, Two-line.

### 9.17 Menu
Hidden option list. Use Dropdown for data collection. Supports section headers and keyboard shortcuts.

### 9.18 Nav
Primary wayfinding. One level of nesting. Item types: NavItem, NavCategoryItem, NavSubItem, Section Header, Divider, Flex Space, App Item.

### 9.19 Popover
Non-blocking contextual surface. 13 placement options. Colour modes: Default, Inverted, Brand.

### 9.20 Progress Bar
Shows task progress. Use only for tasks >1 second. Static or Indeterminate. Status: Default, Success, Warning, Error.

### 9.21 SearchBox
Search input with clear (×) and filter controls. Appearances: Outline, Filled Darker, Filled Lighter, Transparent.

### 9.22 Status Indicator
Icon + text representing object/process state. Categories: Active, Error, Informational, Success, Warning.

### 9.23 Toast
Temporary non-critical notification. Statuses: Informational, Success, Warning, Error, Upload, Download, Spinner, Avatar.

---

## 10. Documentation & References

- Official Fluent 2 site: [https://fluent2.microsoft.design](https://fluent2.microsoft.design)
- Fluent 2 Web React components: [https://react.fluentui.dev](https://react.fluentui.dev)
- Color tokens reference: [https://fluent2.microsoft.design/color-tokens2](https://fluent2.microsoft.design/color-tokens2)
- Typography: [https://fluent2.microsoft.design/typography](https://fluent2.microsoft.design/typography)
- Design tokens: [https://fluent2.microsoft.design/design-tokens](https://fluent2.microsoft.design/design-tokens)

---

*Document prepared for Anti Gravity — UI enhancement handoff. All token values sourced from Fluent 2 Web v9 official specifications.*
