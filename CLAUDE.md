# rybummy.github.io: Ryan Xu's personal site

Live at https://rybummy.github.io. Plain HTML, CSS and a little JS. No build step, no framework; the one library (perfect-freehand, MIT) is inlined in `ink.js`.
GitHub Pages serves the `main` branch as-is, so merging to `main` publishes.

Ryan cares a lot about design. **Keep the look exactly as described here unless Ryan asks for a change.**
When he does, update this file in the same change so it stays the source of truth.

## Files

| File | What it holds |
|---|---|
| `index.html` | All content. Every section is a `<section class="panel" id="...">` inside `<main>`. |
| `styles.css` | All styling. Design tokens are the CSS variables at the top in `:root`. |
| `script.js` | Tab switching only (shows one panel, syncs the URL hash, marks the active tile). |
| `ink.js` | Draws the hand-inked frames, bubbles, hatching and focus lines (see Ink rules). |
| `assets/icons/*.svg` | The six pixel-art nav icons (12×12 grid, original art). |
| `themes/manga-mix/`, `themes/ink-panels/`, `themes/soft-sky/` | Archived earlier themes (own `index.html` + `styles.css`, share `script.js` and `assets/`). Keep them in sync only if Ryan asks. |
| `assets/tex/*.png` | Ink textures used by the archived X4 theme (original, generated). |
| `assets/Ryan_Xu_Resume.pdf` | The resume linked from the Resume panel. |
| `assets/ryan-portrait.jpg` | Ryan's photo (4:5 crop of his sunset headshot), taped into the name panel in full color. |
| `assets/resume-preview.jpg` | Page-one image of the resume (820px wide). Regenerate when the PDF changes. |

## Design: "H1 · Hand-inked"

A printed manga page where the linework is drawn by hand-like pen strokes, in black and white except for Ryan's full-color photo ("Mono", Dec 15; Ryan tried per-section heading colors and chose this instead). `ink.js` draws every panel frame, speech bubble, heading underline, hatch line and focus line as SVG pen strokes (perfect-freehand, MIT, inlined) on load, on resize and on tab change. Color comes only from Ryan's full-color photo, the pixel icons (on hover/active) and his project chart. Live since Dec 15, 2026 (Ryan picked it on the mockup canvas after X4).
**No Japanese characters, no sound-effect lettering, no illustrated people** (Ryan finds those "weeb" or AI-sloppy). Screentone dots only as a light accent, never dominant.

Archived themes (standalone pages, marked noindex, share `script.js` and `assets/`):
- `themes/manga-mix/`: "X4 · Manga mix" (PNG textures, Patrick Hand SC lettering), live Dec 15 before H1.
- `themes/ink-panels/`: "M2c · Ink panels" (B&W with a color flood on hover).
- `themes/soft-sky/`: "S2 · Soft sky", the first theme.
To switch back, copy that folder's `index.html` and `styles.css` to the root, change their `../../` paths back to plain ones, and drop the `ink.js` script tag if the theme doesn't use it.

### Layout
- Unchanged: left third = name panel on top, 3×2 icon tiles below; right two-thirds = one content card showing the active section.
- Default section is About Me. Links: `/#about`, `/#experience`, `/#projects`, `/#hobbies`, `/#resume`, `/#contact`.
- At ≥1000px the left column is sticky. Below that it stacks above the card; tapping a tile scrolls to the card.
- Gutters between panels are `--gutter` (12px), like a manga page.

### Tokens (`styles.css` `:root`)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#fdfdfb` | Page background (the gutters) |
| `--white` | `#ffffff` | Panels |
| `--ink` | `#121212` | Lines, headings, text, solid-black panels |
| `--ink-2` / `--ink-3` / `--muted` | `#1c1c1c` / `#2e2e2e` / `#4a4a4a` | Body copy and meta |
| `--cvs-red` | `#cc0000` | "CVS Health" name on hover of its experience box only |
| `--g1` / `--g2` / `--g3` | `#f2f2f0` / `#dcdcda` / `#9b9b99` | Flat grey shading (hover) |

### Type
- **Anton**: the name and h2 headings.
- **Comic Neue Bold** (`--letter`), uppercase: manga-style lettering for speech bubbles, narration boxes (tagline, dates, chips, kickers), tile labels, buttons, contact labels. Ryan chose it over Itim and Patrick Hand SC because it's closest to the lettering in his manga references.
- **Archivo**: body copy.
- No other fonts.

### Ink rules (`ink.js`, settings in the `O` object at the bottom)
- Frames: four even-width ink bands per panel with square caps, so corners are solid. Ryan does not want corners that thin, taper or overshoot.
- Drawing must look identical on every tab and visit: strokes are seeded from the element's selector, section and index, never from its size. Don't add anything that changes layout between tabs (e.g. tile labels keep a fixed box).
- Shading is orderly parallel hatching (one direction, evenly spaced, lines fade out gradually): name panel sky, card top-right corner, small corner on project hover. No random cross-hatch patches (Ryan disliked them).
- Light screentone dots: the name panel's sky band and tile hover only.
- About Me is a large oval speech bubble. On desktop its tail runs from the bubble across both panel borders to Ryan's face in the photo; on phones it points down. "Hi, I'm" is a thought bubble (oval plus two small circles toward the photo).
- Active tile: hand-drawn focus lines; hobbies: plain white panels, flat grey on hover (Ryan found hatched/black/dotted backgrounds clashed with the captions, and also rejected a hatched strip below them). Work-in-progress project: solid black panel. Buttons and contact rows fill black on hover.
- Ryan's photo: right side of the name panel, tilted −2°, always full color (Ryan rejected B&W and a painted/drawn filter), held by four strips of masking tape (cream paper, torn ends, no outline; Ryan found outlined translucent tape buggy). On phones it sits above the name.
- Motion is off under `prefers-reduced-motion`.

### Icons
- 12×12 pixel art (`<rect>`s, crispEdges), 40px, original art; don't copy sprites from any game.

### Don'ts
- No emoji, gradient washes, colored accents or headings (one exception Ryan asked for: "CVS Health" in Experience turns `--cvs-red` `#cc0000` while its box is hovered), dark mode, extra fonts.
- No Japanese text, sound effects, or illustrated characters. Don't flood panels with screentone dots.
- No hatching or lines behind paragraphs.
- No frameworks or build tools unless Ryan asks; keep it readable by hand.
- No placeholder text on the live site.

## Content rules
- Ryan approves all copy. The About Me paragraph and the three experience headlines are his exact words: don't rewrite them.
- Professional experience opens with a one-line `.panel-note` link to the Resume tab ("Just want the bullet points? See my resume →"), approved by Ryan.
- Each experience entry can carry a short personal reflection in `<p class="story">` paragraphs under the headline. When an entry has one, Ryan may drop its resume bullets (CVS has none). These are Ryan's own words (typo fixes only): don't rewrite them.
- When Ryan says "add" something, add it; don't replace existing items.
- Each hobby card has a short caption in Ryan's words (`.hobby p`, in Comic Neue lettering, uppercase, under the label; Ryan wants this page less formal). Typo fixes only.
- Projects order: the work-in-progress tutor bot first, then the rest.
- A project with a public link is an `<a class="project" href="...">` with a "View on GitHub ↗" line; one without is a `<div class="project">` with no link line.
- A project with more than one link (e.g. GitHub + poster) is a `<div class="project">` with a `.links2` row of `<a class="more">` links. Device-Driven Inequity is a full-width `.has-figure` card: text left, Ryan's chart (`assets/cph100-chart.png`, full color, his choice) right, poster PDF at `assets/cph100-poster.pdf`. Ryan rejected a poster thumbnail (unreadable).

## Checking a change
After changing `styles.css`, `script.js` or `ink.js`, bump the `?v=` on its tag in `index.html` so returning visitors don't get a stale cached copy.
Open `index.html` in a browser (no server needed) and check each section at desktop width and at 390px wide.
