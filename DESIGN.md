---
name: LUBB Integrated
description: The digital operating layer for Saudi businesses — one dark, calm world where light marks the core.
colors:
  night: "#0f0f10"
  charcoal: "#111112"
  charcoal-raised: "#18171a"
  charcoal-elevated: "#201e21"
  charcoal-line: "#2a282b"
  charcoal-line-strong: "#3a3639"
  cream-ink: "#f4efe8"
  ink-soft: "#d9d2ca"
  muted-stone: "#a9a29b"
  muted-cool: "#b3b9b8"
  petrol-950: "#0d1d22"
  petrol-900: "#12303a"
  petrol-800: "#1b4c58"
  petrol-glow: "#4fb0c0"
  petrol-mist: "#9fd5de"
  burgundy-950: "#1c0f13"
  burgundy-900: "#2e1419"
  burgundy-800: "#4e242d"
  burgundy-700: "#713b46"
  gold: "#c9a466"
  gold-light: "#e3b36d"
  warm-rose: "#e07b8f"
  warm-apricot: "#e8a76a"
  field-ground: "#141315"
  field-line: "#7a736d"
  placeholder: "#8c857e"
  error: "#ff7a6e"
typography:
  display:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "clamp(58px, 7.4vw, 132px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "0em"
  headline:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 76px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  headline-xl:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "clamp(64px, 9vw, 168px)"
    fontWeight: 700
    lineHeight: 0.95
  title:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.7vw, 46px)"
    fontWeight: 700
    lineHeight: 1.3
  accent:
    fontFamily: "Thmanyah Serif Display, Georgia, serif"
    fontWeight: 900
  lead:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "clamp(19px, 1.5vw, 23px)"
    fontWeight: 400
    lineHeight: 1.75
  body:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.4
  micro:
    fontFamily: "Thmanyah Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "20px"
  pill: "999px"
spacing:
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  gutter: "24px / 32px / 48px"
  page-margin: "clamp(20px, 4.4vw, 72px)"
  section: "clamp(96px, 13vh, 150px)"
components:
  button-primary:
    backgroundColor: "linear-gradient(90deg, {colors.warm-rose}, {colors.warm-apricot})"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.sm}"
    padding: "0 28px"
    height: "54px"
    typography: "{typography.label}"
  button-secondary:
    backgroundColor: "{colors.cream-ink}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "54px"
  button-small:
    backgroundColor: "linear-gradient(90deg, {colors.warm-rose}, {colors.warm-apricot})"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "42px"
  field:
    backgroundColor: "{colors.field-ground}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "52px"
  panel:
    backgroundColor: "{colors.charcoal-raised}"
    rounded: "{rounded.lg}"
  index-row:
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "clamp(20px, 2.6vh, 28px) 0"
  tag:
    backgroundColor: "{colors.petrol-800}"
    textColor: "{colors.petrol-mist}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: LUBB Integrated

## Overview

**Creative North Star: "The Lit Core"**

لُبّ means the core. The system is a dark, quiet room with one light in it: everything rests on charcoal, and colour appears only where the core of a screen is: the one accent word in a heading, the button that acts, the lens that shows the mark in colour, the row under the visitor's cursor. Nothing else glows. The calm comes from restraint, not from emptiness: large type, generous screens, hairline rules, and real work shown at true size.

The world is Arabic-first and right-to-left, written so one stylesheet serves both directions (logical properties, a `--fwd` sign for motion). It is built for Saudi decision-makers reading on a laptop at the office or a phone between meetings, so it stays legible before it is atmospheric: text never drops below AA, and every effect has a still state on touch screens and under reduced motion.

Structure and interaction take their cue from askane.agency, which the owner chose as the reference (patterns only: no code, copy or pictures taken): one section per screen, start-aligned headlines, ruled index rows, a cursor that answers, a closing line and a giant mark in the footer.

**Key Characteristics:**
- One dark ground (#0f0f10 / #111112); depth comes from petrol and burgundy light pooled in the corners of a section, never from boxes.
- One warm gradient (rose → apricot) for action and one emphasised word; never for decoration.
- Thmanyah Sans for everything; Thmanyah Serif Display only for the accent word and small numerals.
- Hairline rules and ruled grids instead of cards.
- The pointer is a light source: spotlight, lens, title fill. Touch gets the still version.

## Colors

Five brand colours, each with one job: charcoal carries the page, cream carries reading, petrol gives depth and system state, burgundy gives warm depth, gold marks numbers. Rose and apricot are burgundy and gold turned up to light, and only ever appear together as the warm gradient.

### Primary
- **Warm Gradient** (Rose #e07b8f → Apricot #e8a76a, 90deg; 270deg in RTL so it always runs with the reading): the primary button, the accent word, a hovered row title, the hovered row arrow. Dark ink on it (6.65:1 on rose, 9.14:1 on apricot).

### Secondary
- **Petrol Glow** (#4fb0c0): focus rings, the live dot, the cursor spotlight, the hero lens, a selected slot. 7.58:1 on the page.
- **Petrol Depth** (#0d1d22, #12303a, #1b4c58): pooled light in section grounds (assistant, booking, the foot of services and process), the user's chat bubble, the text-selection colour.
- **Petrol Mist** (#9fd5de): text on petrol tags.

### Tertiary
- **Burgundy Depth** (#1c0f13, #2e1419, #4e242d, #713b46): warm light pooled opposite the petrol in hero and booking grounds; one stop of the footer hairline.
- **Gold** (#c9a466): small numerals and column heads (`--num`), the invoice badge, document ticks. 8.2:1 on the page. **Light Gold** (#e3b36d) only inside the hero lens.

### Neutral
- **Night** (#0f0f10): the page and most section grounds.
- **Charcoal** (#111112): grounds that fade into petrol or burgundy; ink on the warm gradient and on cream.
- **Charcoal Raised / Elevated** (#18171a, #201e21): chat bars, drawn windows, inner panels.
- **Charcoal Line / Strong** (#2a282b, #3a3639): hairlines and row rules; control outlines at rest.
- **Cream Ink** (#f4efe8): all text, the secondary button fill. 16.75:1 on night.
- **Ink Soft** (#d9d2ca): secondary text lifted under hover.
- **Muted Stone** (#a9a29b): secondary text on charcoal (7.6:1). **Muted Cool** (#b3b9b8): the same role on petrol grounds (6.99:1 on #12303a).
- **Field** (#141315 ground, #7a736d line at 3.97:1, #8c857e placeholder at 5.09:1), **Error** (#ff7a6e, 7.54:1, always with a "!" mark).

### Named Rules
**The One Light Rule.** On any one screen, the warm gradient appears in at most two places: the accent word and the primary action. If a third thing wants to glow, it is not the core.

**The Paired Warmth Rule.** Rose and apricot never appear alone as a flat fill or text colour. They exist only as the gradient.

**The No Light Ground Rule.** There are no cream or white sections. Cream is ink, never a ground (the secondary button is the one cream surface).

## Typography

**Text Font:** Thmanyah Sans 400/500/700/900 (fallback system-ui)
**Accent Font:** Thmanyah Serif Display 700/900 (fallback Georgia)

**Character:** A sober, contemporary Saudi grotesque does all the talking; the serif display arrives once per heading like a signature, carrying the warm gradient.

### Hierarchy
- **Display** (700, clamp(58px, 7.4vw, 132px), 1.08; EN 0.98 and -0.04em): the page's one headline. Its accent word sits on its own line at 1.08em.
- **Headline** (700, clamp(34px, 4.6vw, 76px), 1.2; EN 1.08 and -0.03em): section headings, `text-wrap: balance`, 11–12em max.
- **Headline XL** (700, clamp(64px, 9vw, 168px), 0.95): a one-word section title (Services).
- **Title** (700, clamp(26px, 2.7vw, 46px), 1.3): titles in index rows; work rows run larger (clamp(30px, 3.4vw, 60px), 1.15).
- **Lead** (400, clamp(19px, 1.5vw, 23px), 1.75; EN 1.6): the paragraph under a heading, 32em max, muted.
- **Body** (400, 18px / 17px on phones, 1.7; EN 1.6).
- **Label** (700, 15px): field labels, footer column heads, header links (16px).
- **Micro** (13px): tags, meta lines inside drawn interfaces.

### Named Rules
**The One Lit Word Rule.** A heading has at most one accent word (`<Acc>`), chosen because it is the heading's core noun. Never the first and last word both, never a whole line of body text.

**The No Kicker Rule.** No eyebrow label above a heading and no uppercase tracked labels. The heading carries itself.

**The Native Numerals Rule.** Arabic pages use Arabic-Indic digits (٠١, ٤ ساعات) via `pad()` and `Intl` with `nu-arab`; English uses Western digits. Numbers in tables are tabular (`.num`).

## Layout

- **Page margin** `clamp(20px, 4.4vw, 72px)` on both sides; **grid** 12 columns with a 24 / 32 / 48px gutter (from 768 / 1200px).
- **One section per screen.** Every section is exactly one or two screens tall at desktop (`min-height: 100svh` or `200svh`) and a section's heading is never shown under another section. On phones a section grows with its content and nothing overlaps.
- **Section head** (`.sec__head`): the heading on the reading side across 6 columns, the lead on the far side across columns 9–12, aligned to their baselines. Below 1000px both span 9 columns, below 640px full width.
- **Splits** (assistant, booking): text in columns 1–6, the visual or form in 7–12, from 1000px; stacked text-first below.
- **Section rhythm** `clamp(96px, 13vh, 150px)` top and bottom, 64px on phones. Short laptop screens (max-height 820px) tighten split sections so they still fit one screen.
- **Header** fixed, 76px (68px under 900px): logo at the start, links in the middle, clock, language, WhatsApp and the small button at the end. Under 900px the links fold into a full-screen menu.
- **Inner pages** build from the same parts: a start-aligned page head (Headline with one accent word + Lead, the Display size only on the homepage), then sections of index rows, splits and panels, and the shared footer with its closing line.
- **Breakpoints:** 640, 900, 1000, 1100, 1280px.

## Elevation & Depth

Depth is light, not shadow. Surfaces sit flat on the dark; a section feels deep because petrol or burgundy light pools at its edges (radial gradients from the 950/900 shades), and a raised surface is a slightly lighter charcoal or a 82% glass of it with a 1px inner hairline. Shadows exist only to lift something that floats over the page.

### Shadow Vocabulary
- **Warm lift** (`0 10px 30px -16px` rose at 80%; hover `0 16px 34px -14px` apricot at 80%): under the primary button only.
- **Float** (`0 40px 90px -50px rgba(0,0,0,.9)`): the booking panel, drawn windows, the chat.
- **Lens** (`0 0 0 1px rgba(244,239,232,.25), 0 30px 70px -20px rgba(0,0,0,.8)`): the work lens and hero ring.

### Named Rules
**The Pooled Light Rule.** A section ground is the page colour plus at most two radial pools of petrol or burgundy, placed on opposite corners and mirrored in RTL.

**The Flat Rest Rule.** Rows and logos have no shadow; they answer the cursor with light (spotlight, gradient fill), not with lift.

## Shapes

Gently rounded and consistent: 10px for anything you press or type into (buttons, fields, thumbnails), 14px for rows and bubbles, 20px for panels, windows and the chat, full pills for tags and the skip link, circles for the lens, avatars and round icon buttons. Lines are 1px hairlines; grids get small crosses (11px) at their joins instead of boxes.

## Components

### Buttons
- **Shape:** 10px corners, 54px tall (42px in the header), 28px side padding.
- **Primary:** the warm gradient at 140% width, charcoal ink, label then a 1px hairline then the arrow (18px). The arrow points with the reading direction.
- **Hover / Active:** the gradient slides (0.5s), the button lifts 2px and the arrow moves 4px forward; on press it scales to 0.97. Focus is the 2px petrol ring.
- **Secondary (`.btn--quiet`):** cream fill, charcoal ink, no glow; white on hover.
- **WhatsApp (`.btn--wa`):** the brand icon replaces the arrow and drops the hairline.
- One primary and one secondary per screen at most.

### Index rows
The system's signature list (`.ix` / `.ix__row`), used for services, selected work, and every future list of cases, solutions or articles.
- A numbered line (serif numerals, muted) → title → description or kind → thumbnail or round arrow, separated by hairlines.
- **Hover / focus:** a soft cursor spotlight (warm on services, petrol elsewhere), the title slides 16px forward and fills with the warm gradient, the round arrow fills with it.
- Work rows add the **lens**: a 300px circle that follows the cursor carrying the project's screen.

### Panels
- **Corner Style:** 20px.
- **Background:** charcoal glass (`#18171a` at 82%) with a 1px inner hairline; the booking panel adds the float shadow.
- Never nested: a panel never holds another panel.

### Inputs / Fields
- **Style:** #141315 ground, 1px #7a736d inner line, 10px corners, 52px tall, 17px text, labels above in Label weight.
- **Hover:** the line lightens to #a9a29b. **Focus:** 2px petrol line, rose caret.
- **Error:** 2px error line that stays under hover and focus, and a message under the field led by a round "!" mark.
- Selects draw their own chevron and mirror it in RTL.

### Navigation
- Header links at 82% opacity, full on hover and on the current page; the language switch is a plain link labelled in the other language.
- The phone menu is a full screen of large serif links with the primary button and WhatsApp at its foot.

### The Lens (signature)
The hero shows the LUBB mark as a halftone of cream dots; a 130px lens follows the cursor (eased) and shows the mark in its true petrol and gold behind a glass ring. With no cursor it drifts slowly; on phones and under reduced motion it is hidden and the halftone stays.

### Footer
A closing line set at Headline size with one accent word and the primary button, then brand / company / contact / follow columns, the legal line, and the LUBB mark cropped very large at 7% opacity.

### Inner pages (`app/styles/pages.css`, `components/pages/`)

Every page outside the homepage is composed from the same blocks, in content order, one screen each (two for long lists): **page hero** (breadcrumb, one headline with its lit word, lead, booking button, the reply note; fills the first screen, headline low), **statement** (one large claim beside its paragraph; the petrol ground marks the problem or the answer), **numbered cards** (glass panels, three across, two for four items), **ruled rows** (tiers, modules, steps: code or number, title, line; not links), **groups** (capability lists under a hairline), **stack** (plain tool names as quiet pills, never logos or partner badges), **FAQ** (native disclosure rows, heading sticky beside them), **linked index rows** (the services-list pattern for every cross-link), and the **booking section** as the close. Content lives in `lib/site/content/` against the types in `lib/site/types.ts`; routes in `lib/site/routes.ts`, every page under its market (`/ar-sa`, `/en-sa`; markets, their pages, section order and prices in `lib/site/markets.ts`; `/` redirects to `/ar-sa`).

## Do's and Don'ts

### Do:
- **Do** start every heading on the reading side (right in Arabic, left in English) and give it at most one accent word.
- **Do** use the warm gradient only for the primary action and the accent word (The One Light Rule).
- **Do** show real work at true size (client screens, the assistant's chat) instead of icons or illustrations.
- **Do** give every pointer effect a still equivalent for touch and `prefers-reduced-motion`.
- **Do** write Arabic first and natively; keep Arabic line height at 1.7–1.75 and English at 1.6.
- **Do** use tokens (`app/styles/tokens.css`); page CSS composes components and never redefines a colour.

### Don't:
- **Don't** add cream, white or light sections.
- **Don't** put an eyebrow or kicker label above a heading, or use uppercase tracked labels.
- **Don't** build sections out of rows of same-size icon cards; use index rows, splits or a ruled grid.
- **Don't** use rose or apricot as a flat colour, or the gradient on body text, icons or borders.
- **Don't** nest panels or put a shadow on a row.
- **Don't** use violet or lavender anywhere in LUBB's own design.
- **Don't** copy askane.agency's code, copy, pictures or exact effects; follow its patterns only.
