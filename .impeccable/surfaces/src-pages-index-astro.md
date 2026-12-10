---
version: 2
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/SystemsHero.astro","src/components/ArchMap.astro","src/pages/work/tracking-platform.astro","src/pages/work/firebridge.astro","src/pages/work/docker-inspector.astro","src/pages/404.astro"]
---

## Scope and mode

Whole site: homepage (`src/pages/index.astro`, first screen and systems in `SystemsHero.astro`), case studies (`src/pages/work/*`), 404. Mode: Persuade. Audience, proof and constraints live in PRODUCT.md; the visual system lives in DESIGN.md ("The Well-Lit Schematic").

## Direction contract

THESIS: A calm, product-grade page where his systems, drawn, are the proof. Calm on arrival, depth on demand. It refuses both the developer-portfolio default (gradient word, stack pills, card grid on a navy glow) and themed costume (departures board, container yard, fanfold paper), all of which the owner rejected.

OWN-WORLD: One typeface (Mona Sans), neutral greys, hairlines and tonal bands. Light is ink on paper; dark is a soft near-black lit from above on the first screen, with alternating section bands and hairline rails at the content edges on wide screens. Colour only for meaning: green = live data, grey = simulated, five layer tones in diagrams. The mark is two nodes merging into a green one.

STORY: Within five seconds the visitor reads what he does ("I make messy, real-world data trustworthy, then build AI on it."), who he is and where (data engineer, Agadir, open to remote or relocation), and can email him or download the resume. The drawing shows the pattern behind all his work. One scroll down, four systems with honest status (Freshtrack in production, FIREBRIDGE live, two open-source simulations), each with its full architecture map, flows to pick and a case study or repository.

FIRST VIEWPORT: Header (mark and name left, Work / Experience / About / Contact centred, theme switch and Email me right; clear at the top, frosted once scrolled). Then, centred and filling the screen: the claim (display size, max 22ch), the intro (max 56ch), Email me (primary) and Resume PDF, then the pattern drawing (four sources merging into Ingest, Validate, Store, Serve, output ringed in green) and the caption "The pattern behind every system I build. See the four systems". On phones the drawing and the first half of the caption are hidden. Large screens zoom the page (1.1 / 1.2 / 1.4 from 1800 / 2200 / 2800px) instead of leaving a small column. (Revised 2026-12-10 after three rounds of owner feedback; approved: "now it's good", dark surface "Keep it".)

FORM: Systems explorer one scroll down, on a band: a window with a tab per system (status dot first, ARIA tabs, deep links like /#firebridge), the architecture map straight under the tabs, flow chips, then status, summary, repositories and actions. Motion grammar: data pulses on wires, at most twice, when a drawing first appears or a tab opens; nothing ambient or auto-advancing; reduced motion shows none.

FINISH: Checked in light and dark at about 2560, 1920, 1440, 1280 and 390px wide; astro check clean; OG cards and icons regenerated from the same mark and surface.

## Memorable moment

The green pulse running from the messy sources through to the ringed output, once, as the page settles.

## Unresolved

- The resume PDF still lists internal Freshtrack counts; review before the next resume build.
