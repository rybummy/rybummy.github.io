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
| `themes/ink-panels/`, `themes/soft-sky/` | Archived earlier themes (own `index.html` + `styles.css`, share `script.js` and `assets/`). Keep them in sync only if Ryan asks. |
| `assets/tex/*.png` | Ink textures (hatching, focus lines, brush rule), original and generated. |
| `assets/Ryan_Xu_Resume.pdf` | The resume linked from the Resume panel. |
| `assets/ryan-portrait.jpg` | Ryan's photo (4:5 crop of his sunset headshot), taped into the name panel. |
| `assets/resume-preview.jpg` | Page-one image of the resume (820px wide). Regenerate when the PDF changes. |

## Design: "X4 · Manga mix"

A black-and-white printed manga page. Thin, slightly shaky ink frames, tight white gutters, hand-lettered speech bubbles, and each panel shaded with a different ink technique (pen cross-hatching, flat greys, solid black, focus lines, one light screentone), the way one manga page mixes them. No color except the pixel icons on hover/active and Ryan's photo on hover. Live since Dec 15, 2026 (Ryan picked X4 from the mockup canvas because the previous theme read "comic, not manga" and overused dots).
**No Japanese characters, no sound-effect lettering, no illustrated people** (Ryan finds those "weeb" or AI-sloppy). Don't lean on screentone dots: Ryan said they were overused.

Archived themes (standalone pages, marked noindex, share `script.js` and `assets/`):
- `themes/ink-panels/`: "M2c · Ink panels" (B&W with a color flood on hover), live Dec 15 before X4.
- `themes/soft-sky/`: "S2 · Soft sky", the first theme.
To switch back, copy that folder's `index.html` and `styles.css` to the root and change their `../../` paths back to plain ones.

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
| `--g1` / `--g2` / `--g3` | `#f2f2f0` / `#dcdcda` / `#9b9b99` | Flat grey shading (hover, sky band) |

### Type
- **Anton**: the name and h2 headings.
- **Patrick Hand SC** (`--letter`), uppercase: hand lettering for speech bubbles, narration boxes (tagline, dates, chips, kickers), tile labels, buttons, contact labels.
- **Archivo**: body copy.
- No other fonts.

### Panels, lettering and shading
- Frames: 2.25px ink borders roughened by the `#ink` SVG filter at the top of `<body>` (`scale="2.2"`, `baseFrequency="0.03"`): shaky, but not too shaky.
- About Me is a big oval speech bubble (curved SVG tail) in lettering; "Hi, I'm" is a small oval bubble; the tagline, dates and chips are square narration boxes.
- Shading, by panel (textures are original procedural PNGs in `assets/tex/`, regenerated with a script, not copied art):
  - Name panel: flat grey sky band (`--g1`, top 46%) with light pen cross-hatching (`xh-fade-l.png`) and the generated speed lines (inline SVG).
  - h2: dry-brush underline (`brush-rule.png`).
  - Card: light hatching in the top-right corner (`xh-corner-l.png`).
  - Tiles: flat grey on hover; the active tile gets focus lines (`focus.png`) and a boxed label; icons grayscale at rest, color on hover/active.
  - Experience entries: white, flat grey on hover. Never put hatching or lines behind paragraphs.
  - Projects: the work-in-progress project is a solid black panel spanning the row; others go flat grey with a small hatched corner on hover.
  - Hobbies: three panels, three techniques: cross-hatching, solid black, one light screentone; focus lines on hover.
  - Buttons and contact rows fill solid black on hover.
- Ryan's photo: right side of the name panel, tilted −2°, held by four solid black tape strips with torn ends. Black and white at rest; the color photo wipes in on hover. On phones it sits above the name.
- Motion is off under `prefers-reduced-motion`.

### Icons
- 12×12 pixel art (`<rect>`s, crispEdges), 40px, original art; don't copy sprites from any game.

### Don'ts
- No emoji, gradient washes, colored accents, dark mode, extra fonts.
- No Japanese text, sound effects, or illustrated characters. Don't flood panels with screentone dots.
- No frameworks or build tools unless Ryan asks; keep it readable by hand.
- No placeholder text on the live site.

## Content rules
- Ryan approves all copy. The About Me paragraph and the three experience headlines are his exact words: don't rewrite them.
- Professional experience opens with a one-line `.panel-note` link to the Resume tab ("Just want the bullet points? See my resume →"), approved by Ryan.
- Each experience entry can carry a short personal reflection in `<p class="story">` paragraphs under the headline. When an entry has one, Ryan may drop its resume bullets (CVS has none). These are Ryan's own words (typo fixes only): don't rewrite them.
- When Ryan says "add" something, add it; don't replace existing items.
- Projects order: the work-in-progress tutor bot first, then the rest.
- A project with a public link is an `<a class="project" href="...">` with a "View on GitHub ↗" line; one without is a `<div class="project">` with no link line.

## Checking a change
Open `index.html` in a browser (no server needed) and check each section at desktop width and at 390px wide.
