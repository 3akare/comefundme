Translate this into a Tailwind theme (tailwind.config.js) + a minimal component library spec (Button/Input/Card/Accordion) that matches these tokens.
---
## 1 Color palette

### Primitive (sampled dominant colors)

* **Lime / hero background:** `#D1E723`
* **Royal blue section:** `#2665D5`
* **Maroon (section background family):**

  * deep maroon: `#51000F`
  * slightly lighter maroon: `#690114`
* **Purple section:** `#4F2272`
* **Primary CTA (forest green):** `#254F19`
* **Ink / near-black text:** `#1F1F22`
* **Muted gray text:** `#626258`
* **Off-white page neutral:** `#F1F0EC`
* **White surfaces:** `#FFFFFF`
* **Supporting accents seen in imagery/illustration:** teal `#04A9C7`, orange `#FB6A08`, light pink `#E0B4DD` (use sparingly)

### Semantic mapping (recommended)

* **Backgrounds (color-block sections)**

  * `bg/hero` = `#D1E723`
  * `bg/brand-blue` = `#2665D5`
  * `bg/brand-maroon` = `#51000F` (alt: `#690114` for layered surfaces)
  * `bg/brand-purple` = `#4F2272`
  * `bg/default` = `#F1F0EC`
* **Surfaces**

  * `surface/1` = `#FFFFFF` (cards, inputs)
  * `surface/2` = `#F1F0EC` (light section base)
  * `surface/inverse` = `#690114` on maroon sections (accordion rows)
* **Text**

  * `text/primary` = `#1F1F22`
  * `text/muted` = `#626258`
  * `text/inverse` = `#FFFFFF` (on maroon/blue/purple)
* **Borders**

  * `border/subtle` ≈ `#E5E5E5` (light surfaces)
  * `border/inverse` = `rgba(255,255,255,0.10)` (on dark sections)

### Contrast ratios (WCAG)

Computed using standard relative luminance:

* `#1F1F22` on `#F1F0EC` → **14.42:1** (AAA)
* `#1F1F22` on `#D1E723` → **11.87:1** (AAA)
* `#FFFFFF` on `#51000F` / `#690114` → **≈13:1** (AAA)
* `#FFFFFF` on `#4F2272` → **11.64:1** (AAA)
* `#FFFFFF` on `#2665D5` → **5.38:1** (AA for normal text)

Accessibility implication: **use white text on the blue**, not ink text (ink-on-blue is ~3.06:1 and fails AA for normal body).

---

## 2 Typography

### Typeface categories (inferred)

* **Primary:** modern grotesk / geometric **sans-serif** (high x-height, heavy headings)

  * Suggested stack: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif`
* **Serif:** not used in the screenshot's core UI
* **Mono:** not used (reserve for code snippets only)

### Weights (inferred)

* Headings: **800–900** (hero headline is very heavy)
* Subhead/body: **400–500**
* Buttons/UI labels: **600–700**

### Hierarchical scale (recommended, responsive-friendly)

Assume base body = 16px.

* **H1:** 40–48px (mobile 36–40), weight 900, line-height ~1.05–1.10, letter-spacing `-0.02em`
* **H2:** 32–40px, weight 800–900, lh ~1.10, ls `-0.015em`
* **H3:** 28–32px, weight 800, lh ~1.15, ls `-0.01em`
* **H4:** 22–24px, weight 700–800, lh ~1.20
* **H5:** 18–20px, weight 700, lh ~1.25
* **H6:** 16–18px, weight 700, lh ~1.30
* **Body (base):** 16px, weight 400–500, lh ~1.50–1.60, ls `0`
* **Small:** 14px, lh ~1.45–1.55
* **Caption:** 12px, lh ~1.35–1.45

---

## 3 Spacing and grid

### Spacing system

* Strongly consistent with an **8px base unit** (`8, 16, 24, 32, 48, 64, 96…`).
* Mobile section padding appears ~24px horizontal, ~48–64px vertical per block.

### Grid/layout logic (system architecture)

* **Mobile:** single-column, with occasional stacked media blocks; typical **page padding 20–24px**.
* **Desktop (inferred from common pattern):**

  * **12-column grid**
  * Container max width ~**1200px**
  * Gutter ~**24px**
  * Two-column “copy + media” sections (copy ~5–6 cols, media ~6–7 cols)
* Breakpoints (recommended): `sm 480`, `md 768`, `lg 1024`, `xl 1280`

---

## 4 Component specs

### Buttons (pill CTAs)

**Primary (filled)**

* Background: `#254F19`
* Text: `#FFFFFF` (or `#F1F0EC`)
* Height: **44–48px**
* Padding: **12px 18–22px**
* Radius: **9999px** (true pill)
* Border: `0` (or `1px` transparent)
* Shadow: minimal/none; rely on color + shape
* Hover (recommended): lighten bg ~6–10%, or add subtle shadow

**Secondary**

* Background: `#1F1F22` on light sections, or `#FFFFFF` on dark sections
* Text: inverse accordingly
* Same sizing/radius as primary for consistency

### Inputs (email field)

* Background: `#FFFFFF`
* Text: `#1F1F22`
* Placeholder: `rgba(31,31,34,0.45)`
* Height: **44–48px**
* Padding: **12px 14–16px**
* Radius: **9999px**
* Border: `1px solid #E5E5E5`
* Focus ring: `0 0 0 4px rgba(38,101,213,0.20)` + border `#2665D5`

### Cards / media containers

* Background: `#FFFFFF`
* Radius: **24px** (large rounded rectangles are a key signature)
* Padding: **20–24px**
* Border: none or `1px solid rgba(31,31,34,0.06)`
* Shadow (subtle): `0 10px 30px rgba(31,31,34,0.12)`

### Accordion rows (FAQ)

* Section bg: `#51000F`
* Row surface: `#690114`
* Text: `#FFFFFF`
* Radius: **16–20px**
* Height: auto; row padding **14–18px**
* Divider/border: `1px solid rgba(255,255,255,0.10)`
* Icon: small chevron/plus, **line icon** with rounded stroke

---

## 5 Visual style

* **Color-block sections:** large, flat, saturated backgrounds; hard transitions between sections.
* **Rounded geometry everywhere:** pills + rounded cards create a “friendly” feel.
* **Imagery pattern:** product mockups and photography placed inside rounded containers; occasional “floating” illustrated objects.
* **Depth:** used sparingly—subtle shadows and layering rather than heavy skeuomorphism.
* **No strong gradients/glassmorphism** in the UI shell (any gradients are minimal and mostly in imagery).

---

## 6 Technical implementation

### Design tokens (JSON)

```json
{
  "meta": {
    "source": "screenshot",
    "notes": "Tokens approximated from sampled pixels; sizes inferred from common responsive marketing layouts."
  },
  "color": {
    "primitive": {
      "lime": "#D1E723",
      "blue": "#2665D5",
      "maroonDeep": "#51000F",
      "maroon": "#690114",
      "purple": "#4F2272",
      "forest": "#254F19",
      "ink": "#1F1F22",
      "muted": "#626258",
      "offWhite": "#F1F0EC",
      "white": "#FFFFFF",
      "teal": "#04A9C7",
      "orange": "#FB6A08",
      "pink": "#E0B4DD"
    },
    "semantic": {
      "bgDefault": "#F1F0EC",
      "bgHero": "#D1E723",
      "bgBrandBlue": "#2665D5",
      "bgBrandMaroon": "#51000F",
      "bgBrandPurple": "#4F2272",
      "surface1": "#FFFFFF",
      "surface2": "#F1F0EC",
      "surfaceInverse": "#690114",
      "textPrimary": "#1F1F22",
      "textMuted": "#626258",
      "textInverse": "#FFFFFF",
      "borderSubtle": "#E5E5E5",
      "borderInverse": "rgba(255,255,255,0.10)",
      "focus": "#2665D5",
      "focusRing": "rgba(38,101,213,0.20)"
    },
    "contrast": {
      "inkOnOffWhite": 14.42,
      "inkOnLime": 11.87,
      "whiteOnMaroon": 13.0,
      "whiteOnPurple": 11.64,
      "whiteOnBlue": 5.38
    }
  },
  "typography": {
    "fontFamily": {
      "sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Inter, Helvetica, Arial, sans-serif",
      "serif": "ui-serif, Georgia, Cambria, \"Times New Roman\", Times, serif",
      "mono": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
    },
    "fontWeight": {
      "regular": 400,
      "medium": 500,
      "semibold": 600,
      "bold": 800,
      "black": 900
    },
    "fontSize": {
      "h1": 48,
      "h2": 40,
      "h3": 32,
      "h4": 24,
      "h5": 20,
      "h6": 18,
      "body": 16,
      "small": 14,
      "caption": 12
    },
    "lineHeight": {
      "tight": 1.1,
      "snug": 1.25,
      "normal": 1.5
    },
    "letterSpacing": {
      "tight": "-0.02em",
      "slight": "-0.01em",
      "normal": "0em"
    }
  },
  "spacing": {
    "unit": 8,
    "scale": {
      "0": 0,
      "1": 4,
      "2": 8,
      "3": 12,
      "4": 16,
      "5": 20,
      "6": 24,
      "8": 32,
      "10": 40,
      "12": 48,
      "16": 64,
      "20": 80,
      "24": 96
    }
  },
  "radius": {
    "sm": 12,
    "md": 16,
    "lg": 24,
    "xl": 32,
    "pill": 9999
  },
  "shadow": {
    "sm": "0 2px 8px rgba(31,31,34,0.08)",
    "md": "0 10px 30px rgba(31,31,34,0.12)",
    "lg": "0 18px 60px rgba(31,31,34,0.16)"
  },
  "border": {
    "width": 1
  },
  "grid": {
    "containerMax": 1200,
    "gutter": 24,
    "columnsDesktop": 12,
    "columnsMobile": 4,
    "pagePaddingMobile": 24,
    "breakpoints": {
      "sm": 480,
      "md": 768,
      "lg": 1024,
      "xl": 1280
    }
  },
  "component": {
    "button": {
      "height": 48,
      "radius": 9999,
      "paddingX": 20,
      "paddingY": 12,
      "fontWeight": 600,
      "primaryBg": "#254F19",
      "primaryText": "#FFFFFF",
      "secondaryBg": "#1F1F22",
      "secondaryText": "#FFFFFF",
      "onDarkBg": "#FFFFFF",
      "onDarkText": "#1F1F22"
    },
    "input": {
      "height": 48,
      "radius": 9999,
      "paddingX": 16,
      "border": "1px solid #E5E5E5",
      "bg": "#FFFFFF",
      "text": "#1F1F22",
      "placeholder": "rgba(31,31,34,0.45)",
      "focusBorder": "#2665D5",
      "focusRing": "0 0 0 4px rgba(38,101,213,0.20)"
    },
    "card": {
      "radius": 24,
      "padding": 24,
      "bg": "#FFFFFF",
      "border": "1px solid rgba(31,31,34,0.06)",
      "shadow": "0 10px 30px rgba(31,31,34,0.12)"
    },
    "accordion": {
      "sectionBg": "#51000F",
      "itemBg": "#690114",
      "radius": 16,
      "padding": 16,
      "border": "1px solid rgba(255,255,255,0.10)",
      "text": "#FFFFFF"
    }
  }
}
```

### Root-level CSS variables

```css
:root {
  /* Primitive */
  --c-lime: #D1E723;
  --c-blue: #2665D5;
  --c-maroon-deep: #51000F;
  --c-maroon: #690114;
  --c-purple: #4F2272;
  --c-forest: #254F19;
  --c-ink: #1F1F22;
  --c-muted: #626258;
  --c-offwhite: #F1F0EC;
  --c-white: #FFFFFF;

  /* Semantic */
  --bg-default: var(--c-offwhite);
  --bg-hero: var(--c-lime);
  --bg-brand-blue: var(--c-blue);
  --bg-brand-maroon: var(--c-maroon-deep);
  --bg-brand-purple: var(--c-purple);

  --surface-1: var(--c-white);
  --surface-2: var(--c-offwhite);
  --surface-inverse: var(--c-maroon);

  --text-primary: var(--c-ink);
  --text-muted: var(--c-muted);
  --text-inverse: var(--c-white);

  --border-subtle: #E5E5E5;
  --border-inverse: rgba(255,255,255,0.10);

  --focus: var(--c-blue);
  --focus-ring: rgba(38,101,213,0.20);

  /* Typography */
  --font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif;
  --font-serif: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 800;
  --fw-black: 900;

  --fs-h1: 48px;
  --fs-h2: 40px;
  --fs-h3: 32px;
  --fs-h4: 24px;
  --fs-h5: 20px;
  --fs-h6: 18px;
  --fs-body: 16px;
  --fs-small: 14px;
  --fs-caption: 12px;

  --lh-tight: 1.1;
  --lh-snug: 1.25;
  --lh-normal: 1.5;

  --ls-tight: -0.02em;
  --ls-slight: -0.01em;
  --ls-normal: 0em;

  /* Spacing (8px base) */
  --space-0: 0px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  /* Radii */
  --r-sm: 12px;
  --r-md: 16px;
  --r-lg: 24px;
  --r-xl: 32px;
  --r-pill: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(31,31,34,0.08);
  --shadow-md: 0 10px 30px rgba(31,31,34,0.12);
  --shadow-lg: 0 18px 60px rgba(31,31,34,0.16);

  /* Component defaults */
  --btn-h: 48px;
  --btn-px: 20px;
  --btn-py: 12px;

  --input-h: 48px;
  --input-px: 16px;
}
```

If you want, I can also translate this into a Tailwind theme (`tailwind.config.js`) + a minimal component library spec (Button/Input/Card/Accordion) that matches these tokens.
