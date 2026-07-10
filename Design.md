# Design System Identity: Hijama Fathallah (Casablanca)

## 1. Visual Theme & Atmosphere

**Hijama Fathallah**’s digital experience reads like a soothing, premium medical-wellness journal built from therapeutic earth tones and sterile accents. The canvas is a soft, calming putty-cream (`#F3F0EE`) that feels natural and premium. On top of that canvas, everything that matters is shaped like a stadium, a pill, or a perfect circle. The dominant visual gesture is the **oversized radius**: heroes carry 40-point corners, cards go fully pill-shaped, therapeutic service layouts are cropped into circular orbits, and buttons either complete the pill or fit snugly at 20 points. There are almost no sharp corners anywhere on the page.

The second gesture is **orbit and trajectory**. Circular image masks don't sit still — they're connected by thin, hand-drawn-feeling therapeutic teal arcs that span entire viewport widths, implying a holistic constellation of wellness services rather than a simple list. Each circle has a small attached "satellite" — a white micro-CTA holding a navigation or WhatsApp arrow icon — docked onto its perimeter like a moon. The circles feel like they're in motion even though the page is still.

Typography adapts fluidly based on the active localization dictionary. English and French headlines are set at a medium geometric sans weight (500) with tight negative letter-spacing (-2%), giving them confidence without shouting. Body copy runs at a slightly lighter weight (450) chosen because it reads softer than regular 400 without feeling thin. Arabic text dynamically shifts to a premium, deeply elegant Moroccan Maghribi or clean Neo-Kufic/Thuluth-inspired typeface (like Cairo or Tajawal), prioritizing fluid structural curves over blocky presentation. The whole system — warm cream surfaces, pill shapes, circular portraits, traced teal orbits, rich dark-teal custom CTAs — feels simultaneously medical, trustworthy, and editorial.

**Key Characteristics:**

- Warm cream canvas (`#F3F0EE`) replaces traditional white — every surface is tinted, never sterile.
- Extreme border-radius as design language: 40px, 99px, 1000px dominate; anything square is strictly avoided.
- Circular image portraits with attached white satellite-CTAs and traced therapeutic teal orbital paths.
- Ghost "watermark" headlines (cream-on-cream text at heading scale) layered behind circle portraits.
- Rich Deep Teal primary CTAs with 20px radius in the body — providing a highly accessible medical contrast.
- Floating pill-shaped navigation that docks below the viewport top with rounded shoulders.
- Eyebrow labels with a tiny accent dot + uppercase bold tracking — used as the section-category signal.
- Dark warm-teal footer (`#0A2A26`) with four-column link layout and large conversational headline.

---

## 2. Color Palette & Roles

### Primary

- **Clinical Deep Teal** (`#0D9488`): The core therapeutic tone representing medicine, hygiene, and the precise mechanical pump handle. Used for primary CTAs and major interactive elements.
- **Sterile Mint Accent** (`#2DD4BF`): The glowing tone of precision. Used for active states, highlighted interactive borders, and badge glows.
- **Dark Wellness Velvet** (`#0A2A26`): A deep, rich, warm near-black teal used for high-contrast headline copy and the grounding footer background surface.

### Secondary & Accent

- **Prophetic Amber** (`#D97706`): A warm, deep honey gold used selectively to highlight the prophetic heritage, traditional herbs, or organic side elements.
- **Light Therapeutic Teal** (`#14B8A6`): A lighter, vibrant teal used for carousel active indicators and decorative orbital arcs.
- **Earthy Ochre** (`#92400E`): A deep, muted clay brown used for alternative inline text links or minor informational subtitles.

### Surface & Background

- **Canvas Cream** (`#F3F0EE`): The default body background. Warm, putty-toned, calming, and deeply comforting to patients.
- **Lifted Cream** (`#FCFBFA`): One step lighter than canvas — used for nested "raised" sections that want to feel like paper laid on paper.
- **Pure White** (`#FFFFFF`): Reserved for the floating navigation pill, modal cards, inner button fills, and small satellite-CTA circles attached to image portraits.
- **Soft Bone** (`#F4F4F4`): A cool-gray alternative surface used inside minor component subregions.

### Neutrals & Text

- **Dark Wellness Velvet** (`#0A2A26`): Primary headline text color.
- **Charcoal Muted** (`#262627`): A slightly softer black used for general text alternates.
- **Slate Gray** (`#696969`): Muted secondary text — eyebrow label alternative and disabled states.
- **Granite** (`#555555`) and **Graphite** (`#565656`): Deeper gray for inline body accents and link alternates.
- **Dust Taupe** (`#D1CDC7`): Very muted cream-gray used for empty state labels.

### Semantic & Accent

- **WhatsApp Green** (`#25D366`): The standard globally recognized communications color, reserved exclusively for the instant floating CTA action buttons driving direct Casablanca client bookings.

### Gradient System

- **Circular image portraits** where a warm-toned photo subject dissolves beautifully into the cream canvas at its edge.
- **Deep card shadows** on elevated content (`rgba(13,148,136,0.06) 0px 24px 48px`) that create a soft, breathing, colored therapeutic glow beneath media blocks.

---

## 3. Typography Rules

### Font Family

- **Latin Stack (EN/FR)**: `Sofia Sans, Inter, sans-serif` — clean, highly geometric, and deeply professional.
- **Arabic Stack (AR)**: `Cairo, Tajawal, sans-serif` — premium, fluid cuts that mirror the organic curves of the layout when `dir="rtl"` is executed.

### Hierarchy

| Role              | Size | Weight | Line Height  | Letter Spacing | Notes                                                                   |
| ----------------- | ---- | ------ | ------------ | -------------- | ----------------------------------------------------------------------- |
| H1 (hero)         | 64px | 500    | 64px         | -1.28px (-2%)  | Set to `1:1` line-height for a tight vertical rhythm on multi-line text |
| H2 (section)      | 36px | 500    | 44px         | -0.72px (-2%)  | Used in ghost-watermark treatments and section titles                   |
| H3 (card title)   | 24px | 500    | 28.8px (1.2) | -0.48px (-2%)  | Titles inside service/solution cards                                    |
| H4 (subhead)      | 14px | 700    | 18.2px (1.3) | normal         | Used in minor pricing or sub-details                                    |
| Eyebrow (H5)      | 14px | 700    | 14px         | 0.56px (+4%)   | Uppercase/Clean Arabic tracking, paired with a tiny teal dot            |
| Body paragraph    | 16px | 450    | 22.4px (1.4) | normal         | Smooth 450 weight for an exceptionally soft, inviting editorial read    |
| Nav link / Button | 16px | 500    | 16px         | -0.48px (-3%)  | Tight, compact, highly actionable layout                                |
| Footer link       | 14px | 450    | ~20px        | normal         | Lightened weight on dark green footer for airier density                |

---

## 4. Component Stylings

### Buttons

**Primary — Deep Teal Pill**

- Background: Clinical Deep Teal (`#0D9488`)
- Text: Canvas Cream (`#F3F0EE`)
- Border: 1.5px solid Clinical Deep Teal
- Radius: 20px
- Padding: 6px 24px
- Use for: Main clinical actions ("Explore Protocols", "Our Services")

**Secondary — Outlined Pill**

- Background: Pure White (`#FFFFFF`)
- Text: Dark Wellness Velvet (`#0A2A26`)
- Border: 1.5px solid Clinical Deep Teal
- Radius: 20px
- Padding: 6px 24px
- Use for: Auxiliary documentation or informational pathways

**Conversion — Floating WhatsApp Pill**

- Background: WhatsApp Green (`#25D366`)
- Text: Pure White (`#FFFFFF`)
- Border: 0
- Radius: 24px
- Padding: 10px 32px
- Font: Weight 600 / Letter-spacing normal
- Shadow: `rgba(37, 211, 102, 0.3) 0px 12px 24px`
- Use for: Instant primary client booking targets directed at the Casablanca service endpoint.

**Satellite — Circular Micro-CTA**

- Background: Pure White (`#FFFFFF`)
- Icon: Clinical Deep Teal arrow (`→` or `←` depending on RTL layout direction)
- Radius: 50% (perfect circle)
- Size: ~56px diameter
- Position: Docks onto the bottom-right (or bottom-left in RTL) edge of circular service portraits, protruding 40% outward.

---

## 5. Layout Principles

### Spacing System

- **Base unit**: 8px
- **Scale**: 8 / 16 / 24 / 32 / 48 / 64 / 96 / 128
- **Section vertical padding**: ~96–128px on desktop; ~48–64px on mobile.

### Grid & Container

- **Max content width**: ~1200–1280px centered.
- **Column pattern**: 12-column implied. Service grids utilize a staggered, single circular portrait placement rather than rigid blocks, reinforcing a fluid "constellation" feel.

### Border Radius Scale

| Radius | Use                                                                                 |
| ------ | ----------------------------------------------------------------------------------- |
| 3–6px  | Tiny decorative elements, status indicator dots                                     |
| 20px   | Primary and secondary body CTAs (the signature button shape)                        |
| 24px   | Floating booking buttons, modal inner chips                                         |
| 40px   | Hero media frames, large section containers, background shapes                      |
| 50%    | Circular cupping portraits, icon buttons, satellite micro-CTAs                      |
| 99px+  | Full pill shapes — floating navigation, language dropdowns, footer country selector |

---

## 6. Depth & Elevation

| Level | Treatment                                   | Use                                                             |
| ----- | ------------------------------------------- | --------------------------------------------------------------- |
| 0     | No shadow                                   | Default — 95% of surfaces sit directly on the comforting canvas |
| 1     | `rgba(13, 144, 136, 0.04) 0px 4px 24px 0px` | Floating navigation pill — barely-there atmospheric lift        |
| 2     | `rgba(10, 42, 38, 0.06) 0px 24px 48px 0px`  | Elevated cards and cupping kit imagery containers               |

---

## 7. Do's and Don'ts

### Do

- Use Canvas Cream (`#F3F0EE`) as the default body background — never pure white.
- Mask therapeutic and procedural imagery as perfect circles, never raw rectangles.
- Attach a white satellite CTA protruding from the lower boundary of each circular portrait.
- Enable automatic layout switching (`dir="rtl" / dir="ltr"`) instantly when shifting languages via i18n.
- Keep primary marketing elements centered around Clinical Deep Teal (`#0D9488`).

### Don't

- Don't use pure white as a page background — it breaks the premium, soothing tone.
- Don't round image frames at 8–16px — stick exclusively to 20px, 40px, or full 50% circles.
- Don't use heavy, high-opacity directional drop shadows. Keep shadows soft and airy.
- Don't use uppercase transformations for Arabic character arrays.

---

## 8. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: "Clinical Deep Teal (`#0D9488`) — representing the medical cupping components"
- Background: "Canvas Cream (`#F3F0EE`) — warm putty body canvas, never pure white"
- Surface Lift: "Lifted Cream (`#FCFBFA`) — one step lighter than canvas"
- Text Primary: "Dark Wellness Velvet (`#0A2A26`)"
- Text Secondary: "Slate Gray (`#696969`)"
- Conversion Element: "WhatsApp Green (`#25D366`) — reserved for direct Casablanca contact paths"
- Decorative Arc: "Light Therapeutic Teal (`#14B8A6`) — orbital connecting lines only"
- Footer Background: "Dark Wellness Velvet (`#0A2A26`) with Canvas Cream (`#F3F0EE`) links"

### Example Component Prompts

- "Create a circular portrait card 300px in diameter showcasing sterile cupping equipment, cropped to a perfect circle. Attach a 56px white satellite button with a teal arrow icon at the bottom-right, protruding ~40% outside the portrait. Below, add an eyebrow label with a Clinical Deep Teal dot and uppercase/clean text 'SERVICES'. Below the eyebrow, set a 24px title in Dark Wellness Velvet (`#0A2A26`)."
- "Design a primary booking CTA button: WhatsApp Green (`#25D366`) background, White text, 24px border-radius, padding 12px 32px, text reading 'Book Session via WhatsApp'."
- "Build a floating navigation pill: white background with `rgba(13, 144, 136, 0.04) 0px 4px 24px 0px` shadow, 999px border-radius. Position it 24px below the viewport top, centered, containing the brand logo left, language switcher dropdown right, and navigation anchors centered."
