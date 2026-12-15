# rybummy.github.io: Ryan Xu's personal site

Live at https://rybummy.github.io. Plain HTML, CSS and a few lines of JS. No build step, no framework, no dependencies.
GitHub Pages serves the `main` branch as-is, so merging to `main` publishes.

Ryan cares a lot about design. **Keep the look exactly as described here unless Ryan asks for a change.**
When he does, update this file in the same change so it stays the source of truth.

## Files

| File | What it holds |
|---|---|
| `index.html` | All content. Every section is a `<section class="panel" id="...">` inside `<main>`. |
| `styles.css` | All styling. Design tokens are the CSS variables at the top in `:root`. |
| `script.js` | Tab switching only (shows one panel, syncs the URL hash, marks the active tile). |
| `assets/icons/*.svg` | The six pixel-art nav icons (12×12 grid, original art). |
| `themes/soft-sky/` | Archived previous theme (its own `index.html` + `styles.css`, shares `script.js` and `assets/`). Keep its copy in sync only if Ryan asks. |
| `assets/Ryan_Xu_Resume.pdf` | The resume linked from the Resume panel. |
| `assets/ryan-portrait.jpg` | Ryan's photo (4:5 crop of his sunset headshot), taped into the name panel. |
| `assets/resume-preview.jpg` | Page-one image of the resume (820px wide). Regenerate when the PDF changes. |

## Design: "M2c · Ink panels"

Black-and-white manga ink, with color only on interaction: every box floods with its own color when hovered. Live since Dec 15, 2026, when Ryan asked to try it on the real site (from the mockup canvas).
Loosely inspired by manga art (inked linework, speed lines, screentone, speech bubbles, condensed block type). **No Japanese characters, no sound-effect lettering, no illustrated people** (Ryan finds those "weeb" or AI-sloppy).

The previous theme, "S2 · Soft sky", is archived as a standalone page at `themes/soft-sky/` (live at `/themes/soft-sky/`, marked noindex). To switch back, copy `themes/soft-sky/index.html` and `styles.css` to the root and change their `../../` paths back to plain ones.

### Layout
- Unchanged: left third = name panel on top, 3×2 icon tiles below; right two-thirds = one content card showing the active section.
- Default section is About Me. Links: `/#about`, `/#experience`, `/#projects`, `/#hobbies`, `/#resume`, `/#contact`.
- At ≥1000px the left column is sticky. Below that it stacks above the card; tapping a tile scrolls to the card.
- At ≤640px: name 80px, h2 50px, tiles 68px, experience date stacks above the role.

### Color tokens (`styles.css` `:root`)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#fbfaf6` | Page background |
| `--white` | `#ffffff` | Panels, tiles, cards |
| `--ink` | `#141414` | All lines, headings, main text, date and badge boxes |
| `--ink-2` / `--ink-3` | `#1f1f1f` / `#333333` | Lead / body copy |
| `--muted` | `#4d4d4d` | Meta, locations, roles |
| `--c-peach` `--c-yellow` `--c-cyan` `--c-green` `--c-violet` `--c-coral` | `#ffc49a` `#ffd84d` `#7fdcec` `#9be39f` `#c9b8ff` `#ff9f8c` | Hover floods only. Each box sets `--c` to one of them |

Color appears only on hover, focus, tap or the active tile. At rest the page is black and white, and the pixel icons are grayscale.
All text is ink on white or on a hover color (all pass 4.5:1).

### Type
- **Anton** for the name (112px, uppercase, white 12px stroke halo so it reads over speed lines), h2 (72px, uppercase) and hobby cards.
- **Archivo** for everything else (400–900). Labels, kickers, chips, buttons: uppercase, 700–800, +0.03–0.06em.
- No other fonts.

### Shape, texture and motion
- Square corners everywhere except the About speech bubble (44px radius with a tail).
- `.inked` boxes get a hand-drawn wobbly 3px border from the `#ink` SVG filter (`feTurbulence` + `feDisplacementMap`) defined at the top of `<body>`.
- Ryan's photo sits in the name panel (right side, tilted −2°, 3px ink border), held by four dotted black "ink tape" corners with torn ends. Black and white at rest; the color photo wipes in left to right on hover. On phones it sits above the name.
- Speed lines behind the name are a generated SVG (original art). Screentone dots fade from the card's top-right corner.
- Hover flood = `var(--tone), var(--c)` (color plus a light halftone). Project and hobby cards also show a dotted offset shadow.
- Tile hover: lift 4px, tilt −4°. Panels slide in 14px from the left. Everything turns off under `prefers-reduced-motion`.

### Icons
- 12×12 pixel art (`<rect>`s, crispEdges), 40px in a 76px tile, outline `#3a2e39`, warm fills. Shown grayscale at rest, full color on hover and when active.
- Original art; don't copy sprites from any game.

### Don'ts
- No emoji, gradient washes, left-border accent cards, dark mode, extra fonts.
- No Japanese text, sound effects, or illustrated characters.
- No frameworks or build tools unless Ryan asks; keep it readable by hand.
- No placeholder text on the live site.

## Content rules
- Ryan approves all copy. The About Me paragraph and the three experience headlines are his exact words: don't rewrite them.
- Professional experience opens with a one-line `.panel-note` link to the Resume tab ("Just want the bullet points? See my resume →"), approved wording pending.
- Each experience entry can carry a short personal reflection in `<p class="story">` paragraphs under the headline. When an entry has one, Ryan may drop its resume bullets (CVS has none). These are Ryan's own words (typo fixes only): don't rewrite them.
- When Ryan says "add" something, add it; don't replace existing items.
- Projects order: the work-in-progress tutor bot first, then the rest.
- A project with a public link is an `<a class="project" href="...">` with a "View on GitHub ↗" line; one without is a `<div class="project">` with no link line.

## Checking a change
Open `index.html` in a browser (no server needed) and check each section at desktop width and at 390px wide.
