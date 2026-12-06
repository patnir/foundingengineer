# foundingengineer.com design

Reference for any page or subdomain (blog, japan., project pages) that should look like foundingengineer.com. The source of truth is `app/globals.css`, `app/layout.tsx`, `app/page.tsx` and `app/print-band.tsx`; copy from them rather than reinventing.

## Feel

Risograph / screen print. Warm cream paper, flat inks, halftone dots, hard 1.5px ink rules, no shadows, no gradients on UI, no rounded cards. Compact and information dense: a page opens straight into content, with no hero, tagline or intro paragraph.

## Palette (CSS variables in `:root`)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#f2e5c8` | page and section background |
| `--paper` | `#f7ecd4` | light text on dark fills, cloud shapes |
| `--paper-2` | `#ecdcb8` | secondary light text (footer) |
| `--ink` | `#221c18` | body text, all borders and rules |
| `--muted` | `#6e5c49` | dates, meta, nav links |
| `--accent` | `#c4502a` | vermilion: links, hover, numbers, accent pills, `.com` in logo |
| `--rust` | `#9a3322` | darker vermilion, halftone dots on accent |
| `--indigo` | `#2b4263` | section labels, footer background |
| `--slate` | `#6f86a0` | far ridges in illustrations |
| `--straw` | `#c99a4e` | highlights; tint cells at `rgba(201,154,78,0.16)` |
| `--rule` | `#cdb994` | thin dividers between list rows |
| `--rule-soft` | `#e0cfa8` | faintest dividers |

Never introduce new colors; pick from these. Theme color is `#c4502a`.

## Type

Loaded with `next/font/google` in `app/layout.tsx`:

- **Inter** (`--font-inter`): body, 13–14px, line-height 1.45.
- **Fraunces** (`--font-serif`, class `.serif`): titles and names, weight 400–500, letter-spacing -0.02em, line-height 1–1.1. Sizes `clamp(20px, 2.2vw, 24px)` for list titles, `clamp(22px, 2.6vw, 28px)` for cell headings. Italic vermilion for numerals like `01.`.
- **JetBrains Mono** (`--font-mono`, class `.mono`): logo, section labels, dates, tags, URLs, 10–12px.

Section labels: mono, 12px, uppercase, `color: var(--indigo)`, `letter-spacing: 0.12em` (e.g. `PROJECTS`, `WORK`).

## Texture

`body::after` lays a fixed grain + 4px halftone dot overlay over everything with `mix-blend-mode: multiply`. Keep it on every page; it is what makes flat colors read as printed.

## Layout

- Full-width stacked `.section` blocks, each with `border-top: 1.5px solid var(--ink)` and padding `clamp(24px,3.5vw,36px) clamp(16px,4vw,48px)`. No max-width container.
- Page order: `TopNav` (in `.section.hero.no-top-border`) → content sections → `PrintBand` → `.section.footer`.
- Lists: `.project-list` (1 column, 2 at ≥900px), rows separated by 1px `--rule` lines, 12px vertical padding.
- Grids: `.exp-grid` with ink borders on every cell (1 → 2 at 640px → 4 at 1100px), cells padded 16px 18px.
- Spacing is tight: 4–16px gaps inside blocks. If it looks airy, tighten it.

## Components

- **TopNav**: mono logo `foundingengineer` + vermilion `.com`, right side has muted text links and 16px GitHub / LinkedIn / X icons (ink, vermilion on hover). Subpages may add a `← foundingengineer.com` link.
- **Pills**: `.pill` (1.5px ink border, fully round, mono 10–11px), `.pill.accent` (vermilion fill, white text), `.pill.solid` (ink fill).
- **Buttons**: `.btn` ink fill, cream text, 4px radius; `.btn.ghost` outline.
- **Links**: vermilion, underlined with `text-underline-offset: 2px`; external links open in a new tab and may end in ` ↗`. Hover = color change to `--accent`, 120ms.
- **PrintBand** (`app/print-band.tsx`): SVG screen-printed landscape (vermilion sky with halftone, cream clouds, slate/indigo/dark ridges, straw foreground), height `clamp(80px, 11vw, 140px)`, sits right above the footer. Reuse it as is.
- **Footer**: indigo background, 48px round avatar with cream border, name in cream 16px/600, `FOUNDINGENGINEER.COM` in mono 11px `--paper-2` on the right.

## Copy

Short, plain, factual. One line per item. No taglines, no marketing voice, no "I'm passionate about", no filler adjectives. Numbers over adjectives ("500K weekly users"). Projects are portfolio pieces, not services for sale.

## Building a subpage or subdomain

1. Copy `app/globals.css` and the font setup from `app/layout.tsx` verbatim (or import them if in this repo).
2. Reuse `TopNav`, `PrintBand` and `SiteFooter` from `app/page.tsx` / `app/print-band.tsx`.
3. Build content from `.section`, `.section-head` + mono indigo label, `.project-list` or `.exp-grid` patterns.
4. Check it at 375px and desktop widths; nothing should overflow and density should match the home page.
