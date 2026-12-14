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
| `assets/Ryan_Xu_Resume.pdf` | The resume linked from the Resume panel. |
| `assets/resume-preview.jpg` | Page-one image of the resume (820px wide). Regenerate when the PDF changes. |

## Design: "S2 · Soft sky"

Soft, friendly, a little playful, never a game UI. Only the icons are pixel art; everything else is smooth and rounded.

### Layout
- Desktop: left third = name block on top, 3×2 grid of icon tiles at the bottom. Right two-thirds = one white rounded card showing the active section.
- Default section is About Me. Each section has a link: `/#about`, `/#experience`, `/#projects`, `/#hobbies`, `/#resume`, `/#contact`.
- At ≥1000px the left column is sticky. Below that the left column stacks above the card; tapping a tile scrolls to the card.
- At ≤640px (phones): tighter padding, name 52px, tiles 68px, h2 34px, experience date column stacks above the role.

### Color tokens (`styles.css` `:root`)
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#d9e6f7` | Page background (the "deeper sky" blue Ryan picked) |
| `--card` | `#ffffff` | Content card, active tile |
| `--tile` | `#e3ebf5` | Icon tile at rest |
| `--surface` | `#f1f5fa` | Chips, project and hobby cards, secondary button |
| `--line` | `#e4eaf2` | Dividers and borders |
| `--ring` | `#b9c9e6` | Active tile ring, dashed border on work-in-progress cards |
| `--ink` | `#22293a` | Headings and main text |
| `--ink-2` | `#2f3647` | Lead paragraphs |
| `--ink-3` | `#454d60` | Body copy, tile labels |
| `--muted` | `#5b6478` | Meta text, dates' location, "Hi, I'm" |
| `--accent` | `#3c5fb8` | Links, dates, kickers, primary button |
| `--accent-hover` | `#2a4590` | Hover for the above |
| `--wip-bg` / `--wip-ink` | `#ffe7b3` / `#6b4a00` | "Work in progress" badge |

Use only these. Add a new token rather than a one-off hex.
Every text color must keep at least 4.5:1 contrast on its background.

### Type
- One family: **Nunito** (Google Fonts, weights 400/600/700/800/900). Don't add a second font.
- Name: 64px / 800 / line-height 1 / letter-spacing −0.02em.
- Section headings (h2): 42px / 800 / 1.1 / −0.02em, sentence case ("Professional experience", not Title Case).
- Lead paragraph 19px / 1.65. Body 15–17px. Meta 13–14px. Kickers 12px / 700 / uppercase / +0.04em.

### Shape and motion
- Radii: card 32px, tiles 24px, inner cards 20px, pills 999px. Nothing square.
- Shadows are soft and blue-tinted (`rgba(30,50,90,…)`), never gray-black.
- Tile hover: lift 4px and tilt −3° with a springy curve (`--bounce`). Active tile: white with a `--ring` outline and shadow.
- Panels fade and rise 10px on switch. Everything turns off under `prefers-reduced-motion`.

### Icons
- 12×12 pixel art drawn with `<rect>`s, `shape-rendering="crispEdges"`, shown at 40px inside a 76px tile.
- Outline color `#3a2e39`; fills are warm, cheerful colors. Keep new icons on the same 12×12 grid and outline color.
- They are original art. Don't copy sprites from any existing game.

### Don'ts
- No emoji, gradient washes, left-border accent cards, dark mode, or extra fonts.
- No frameworks or build tools unless Ryan asks; keep it readable by hand.
- No placeholder text on the live site.

## Content rules
- Ryan approves all copy. The About Me paragraph and the three experience headlines are his exact words: don't rewrite them.
- When Ryan says "add" something, add it; don't replace existing items.
- Projects order: the work-in-progress tutor bot first, then the rest.
- A project with a public link is an `<a class="project" href="...">` with a "View on GitHub ↗" line; one without is a `<div class="project">` with no link line.

## Checking a change
Open `index.html` in a browser (no server needed) and check each section at desktop width and at 390px wide.
