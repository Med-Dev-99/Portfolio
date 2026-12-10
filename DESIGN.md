---
name: mohamedelkorchi.com
description: A calm, product-grade site for one data engineer's systems, light and dark, where the architecture drawings are the proof.
colors:
  ink: "#0d0d10"
  ink-strong: "#2a2a31"
  paper: "#ffffff"
  mist-band: "#f8f8f9"
  haze: "#f3f3f5"
  hairline: "#ececef"
  hairline-strong: "#dcdce1"
  slate: "#4a4a55"
  muted-slate: "#6b6b77"
  live-green: "#0a7d4d"
  pulse-green: "#0a8a55"
  source-cyan: "#0e7f9e"
  ingest-blue: "#2f5fd0"
  process-violet: "#6a4fc4"
  store-amber: "#a35f05"
  alert-red: "#c23a1e"
  night: "#0b0b0d"
  night-band: "#0f0f12"
  night-lit: "#15161a"
  night-surface: "#141417"
  night-surface-raised: "#1b1b1f"
  night-hairline: "#202025"
  night-hairline-strong: "#2f2f35"
  moon: "#ededf0"
  moon-2: "#a8a8b3"
  moon-muted: "#8a8a96"
  night-green: "#3ccf8e"
  night-cyan: "#45c2e0"
  night-blue: "#7ea2ff"
  night-violet: "#ab98f5"
  night-amber: "#f0b24a"
  night-red: "#ff8a6b"
typography:
  display:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.9vw, 56px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  display-case:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 6.4vw, 80px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 4vw, 48px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  title-lg:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(16px, 1.25vw, 18px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 550
    letterSpacing: "-0.005em"
  label:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
  window: "18px"
  pill: "999px"
spacing:
  gutter-phone: "20px"
  gutter-tablet: "24px"
  gutter-desktop: "40px"
  container: "1240px"
  section: "clamp(72px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink-strong}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.haze}"
  button-small:
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "36px"
  tag:
    textColor: "{colors.slate}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "24px"
  flow-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
    padding: "5px 13px"
    height: "34px"
  flow-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  explorer-tab:
    textColor: "{colors.slate}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    height: "40px"
  explorer-tab-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  explorer-window:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.window}"
  next-case:
    backgroundColor: "{colors.mist-band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "24px 28px"
---

# Design System: mohamedelkorchi.com

## Overview

**Creative North Star: "The Well-Lit Schematic"**

The site reads like the product page of a well-made data tool, not like a portfolio template. It has one typeface, neutral greys, hairline structure and generous space, and the only drawings are the systems themselves. Colour has jobs and nothing else: green means real data is flowing, grey means simulated, and five muted layer tones tell the stages of a data platform apart in every diagram. The visitor chooses light or dark (it follows their system setting until they do), and both are designed, not inverted.

Each screen holds one calm thing. The first screen is the claim, a sentence about who he is, two actions and one simple drawing of the pattern behind every system: many messy sources merge, get ingested, validated and stored, and come out as one trusted output. The dense architecture diagrams live one scroll down, inside an explorer window with a tab per system. Detail is always there, but it is never crammed into the first view. The owner rejected themed worlds (a departures board, a container yard, fanfold paper) and also rejected a first screen with a dense diagram packed under the intro ("large and stacked"). Calm on arrival, depth on demand.

Dark mode has its own light. The page is a soft near-black, lit from above on the first screen and falling off as you scroll. Sections alternate between the base and a slightly raised band, and on wide screens two hairline rails mark the content edges from top to bottom, like the column lines in the diagrams. Motion is data moving: short pulses travel the wires of a drawing twice when it first comes into view, then stop.

**Key Characteristics:**
- One typeface (Mona Sans, variable weight), tight display tracking, sentence case everywhere.
- Ink-on-paper light theme and a lit, softly layered dark theme, with a header switch between them.
- A centred first screen: claim, intro, two buttons and the pattern drawing; no stack pills, no stats row.
- Systems drawn as real architecture diagrams with hover detail and selectable flows, one scroll down.
- Colour only for meaning: live green, simulated grey, five layer tones.
- Hairlines and tonal bands for structure; shadows only on the explorer window and floating panels.
- The data-merge mark: two nodes merging into one green node.

## Colors

A neutral grey system carries the page; colour appears only to say whether data is live and which stage of a pipeline a box belongs to.

### Primary
- **Ink** (light) / **Moon** (dark): the text colour and the primary action. Primary buttons are solid ink with paper text in light, and solid moon with night text in dark. Pressed flow chips and the selected state use it too. It is never used as a tint.

### Secondary
- **Live Green** (light) / **Night Green** (dark): real data flowing. Status dots for systems in production or live, the ringed output box in the pattern drawing, the green node in the mark, and the data pulses (Pulse Green). Never used for decoration or emphasis.

### Tertiary
- **Layer tones**: Source Cyan, Ingest Blue, Process Violet, Store Amber, and Live Green for Serve, with lighter Night versions in dark. They colour the small dots and icon tiles that tell diagram columns apart, and nothing else. Alert Red marks failures inside diagrams only.

### Neutral
- **Paper** / **Night**: the page ground. Night is a soft near-black, not pure black.
- **Mist Band** / **Night Band**: the raised band behind alternate sections (systems, experience, contact) and the explorer's tab bar.
- **Haze** / **Night Surface Raised**: hover fills and quiet panels.
- **Night Surface**: windows, cards and diagram boxes in dark.
- **Night Lit**: the top stop of the dark first screen's light falloff.
- **Hairline** and **Hairline Strong** (and their Night versions): rules, borders, diagram wires and the edge rails.
- **Slate** / **Moon 2**: secondary text (intros, summaries, captions with weight).
- **Muted Slate** / **Moon Muted**: labels, meta lines, diagram sub-labels, the simulated status.

### Named Rules
**The Colour Has a Job Rule.** Every coloured pixel must answer "live, simulated, or which layer?". If it answers none, it is grey.

**The Simulated Stays Grey Rule.** A system on simulated data never gets green, in a status, a pulse or a badge. Its dot is a hollow grey ring.

## Typography

**Display Font:** Mona Sans Variable (with ui-sans-serif, system-ui)
**Body Font:** Mona Sans Variable
**Label/Mono Font:** none for decoration; the system monospace only for real code, identifiers and file names.

**Character:** One grotesque at different weights: tight and confident at display sizes, open and plain in prose. The voice comes from tracking and weight, not from a second face.

### Hierarchy
- **Display** (600, clamp(34px, 3.9vw, 56px), 1.06, -0.045em): the homepage claim only, centred, max 22ch.
- **Display Case** (600, clamp(40px, 6.4vw, 80px), 1, -0.045em): case study titles.
- **Headline** (600, clamp(32px, 4vw, 48px), 1.1, -0.035em): section titles.
- **Title** (600, 17px, 1.35, -0.015em): row heads, job roles (19px), card names, diagram node labels (14.5px in the SVG).
- **Title Large** (600, 20px, 1.25, -0.02em): sub-section heads such as Education and Certifications.
- **Lead** (400, clamp(16px, 1.25vw, 18px), 1.6): the intro under the claim and section intros, max 56ch.
- **Body** (400, 16px, 1.6): prose, max about 64ch in case studies.
- **Caption** (400, 14px, 1.5): figure captions, phone notes in tables, the mobile menu's secondary lines.
- **Label** (500, 13px, no tracking, sentence case): meta lines, column heads, status words.

### Named Rules
**The No Costume Rule.** No uppercase kickers, no monospace for flavour, no SQL or terminal jokes, no gradient words. Type is set, not dressed.

**The Tabular Where It Counts Rule.** Tabular figures only in tables, dates and figure callouts (`.tnum`); running text keeps the face's natural numerals.

## Layout

A single centred column, 1240px wide, with 20 / 24 / 40px gutters (phone / tablet / desktop). Sections breathe at clamp(72px, 9vw, 128px) top and bottom and are separated by a hairline.

The homepage's first screen fills the viewport below the header and centres its content: claim, lead, buttons, then the pattern drawing (an SVG on a 1160 × 240 grid) and a one-line caption that links to the systems. On phones the drawing is hidden and the screen is just the claim, intro, buttons and the link. The systems section follows on a band, with a section title, one line of instruction and the explorer window.

The explorer window puts its tab bar on top and the diagram straight under it, then the flow chips, then a footer with status, summary, repositories and actions. Below 900px the diagram switches to a phone pipeline view and the flow chips become one sideways-scrolling row.

Wide screens scale the whole page instead of stretching it: from 1800px wide the body zooms to 1.1, from 2200px to 1.2 and from 2800px to 1.4 (`--zoom`). Screen-height units are divided by `--zoom` so the first screen still fits. From 1360px wide, hairline rails at the container edges run the full height of the page.

### Named Rules
**The One Calm Thing Rule.** Each screen has one dominant element. The first screen's is the claim; the dense diagrams start one scroll down.

## Elevation & Depth

Depth is mostly tonal. In dark, the first screen is lit from above (Night Lit at the top, falling off to Night over one screen height). Sections alternate between the base and a raised band, and surfaces step up from band to surface to raised surface. Shadows are kept for things that float: the explorer window, diagram tooltips and the selected tab.

### Shadow Vocabulary
- **Resting** (`box-shadow: 0 1px 2px rgb(16 16 24 / .04), 0 8px 24px -12px rgb(16 16 24 / .12)`; dark: `0 1px 0 rgb(255 255 255 / .03) inset, 0 8px 24px -12px rgb(0 0 0 / .6)`): small floating panels.
- **Window** (`box-shadow: 0 1px 2px rgb(16 16 24 / .04), 0 24px 60px -24px rgb(16 16 24 / .22)`; dark: `0 1px 0 rgb(255 255 255 / .04) inset, 0 30px 80px -30px rgb(0 0 0 / .8)`): the explorer window and tooltips.
- **Button lift** (`box-shadow: 0 1px 2px rgb(16 16 24 / .05)`): buttons at rest.

### Named Rules
**The Light Not Glow Rule.** Light falls from above in one direction, as a linear falloff. No radial glows, no coloured haze, no light behind elements.

## Shapes

Gently rounded rectangles throughout: 8px for small buttons, 10px for buttons, tabs and diagram boxes, 12px for screenshots and tooltips, 16px for panels, 18px for the explorer window. Pills (999px) only for tags, flow chips and the source labels in the pattern drawing. Status is a 7px dot before the word: filled for live, a hollow ring for simulated. Wires are 1.5px hairlines with soft S-curves where sources merge. The mark is three rounded squares, two merging into a green one.

## Components

### Buttons
- **Shape:** gently rounded (10px; small buttons 8px), 44px tall (36px small), 16px side padding, icon 16px before the label.
- **Primary:** solid ink with paper text (dark: moon with night text). One per group: "Email me".
- **Secondary:** surface background, strong hairline border, ink text ("Resume PDF", "Case study", links out).
- **Hover / Focus:** primary moves to ink-strong; secondary fills with haze. Pressing nudges the button down by 1px. Focus is a 2px ink outline, offset 3px.

### Chips
- **Tags:** quiet pills (24px tall, hairline border, slate text) for tools in experience and the toolbox.
- **Flow chips:** 34px pills under a diagram. Pressed is solid ink. On phones they sit in one scrolling row with faded edges, and "All routes" is hidden.

### Cards / Containers
- **Explorer window:** surface background, hairline border, 18px corners, window shadow. Band-coloured tab bar on top; the selected tab is a raised surface with a hairline ring.
- **Next case panel:** band background, hairline border, 16px corners. On hover the border strengthens and the arrow moves 4px.
- **Rows instead of card grids:** smaller pipelines, experience and education are hairline-ruled rows; hover fills a row with haze at 12px radius.

### Navigation
- **Header:** sticky. Clear at the very top of the page; once scrolled it takes a frosted backing (bg at 82%, blur 14px) and a hairline bottom border. Name and mark left, four text links centred (14.5px, 500, slate, haze on hover), theme switch and a small primary "Email me" right. On phones the links move into a popover menu that also offers the resume.
- **Theme switch:** a 40px icon button (moon in light, sun in dark). It uses a view transition and remembers the choice.

### Pattern Drawing (signature)
The first screen's drawing: four source pills (cyan dots) merging through S-curves into four stage cards (Ingest, Validate, Store, Serve), each with a layer-tone dot, a name and a short line of real tools. The output card has a green ring. A green pulse runs the wires twice on load, then stops. Hidden on phones.

### Architecture Map (signature)
Each system's diagram on a 1160-wide grid: five layer columns (Sources, Ingest, Process, Store, Serve) with dashed separators and tone-dot heads, 58px boxes with an icon tile, label and sub-label, wires that end in small dots, and an observability lane. Hovering or focusing a box shows a tooltip. Picking a flow chip highlights that flow and shows its caption. Pulses run once per layer when the diagram comes into view or its tab opens, grey for simulated systems.

### Status Words
A dot and the word: green "In production" or "Live"; grey hollow ring "Simulated data". It sits at the start of each system's footer and on its case study.

## Do's and Don'ts

### Do:
- **Do** keep the first screen to the claim, the intro, two buttons and the pattern drawing, centred, with room around them.
- **Do** put dense detail (architecture maps, tables) one scroll down or deeper, inside windows and rows.
- **Do** design both themes: check every change in light and dark, and on a wide monitor (about 2560px), a laptop (1280 to 1440px) and a phone (390px).
- **Do** use green only for live data and grey for simulated, everywhere.
- **Do** keep dark mode lit from above, alternating bands for sections, and rails on wide screens.
- **Do** run motion as data pulses that play at most twice and respect reduced motion.

### Don't:
- **Don't** bring back themed worlds (departures board, container yard, fanfold paper) or any metaphor costume.
- **Don't** pack a dense diagram, stats row or stack pills into the first screen.
- **Don't** use glow, radial haze, gradient text, dot grids, purple or blue gradients, uppercase eyebrow kickers, monospace as decoration, or icon-tile card grids.
- **Don't** echo FIREBRIDGE's identity (dark with ember orange, Space Grotesk or Inter).
- **Don't** use pure black (#000) for the dark ground; Night (#0b0b0d) is the floor.
- **Don't** let anything animate continuously or advance on its own.
