# Design language

Measured 19 Aug 2026 from [rockstargames.com/VI](https://www.rockstargames.com/VI) and [rockstargames.com/VI/media](https://www.rockstargames.com/VI/media) CSS. Hex and type scale are from their Foundry tokens. This file plus `design-tokens.css` is the look lock for the companion site.

The site must read as the same family: dark cinematic crop, condensed art-deco headlines, pink pill CTA, dusk violet chrome. It must not read as official Rockstar. No wordmark, no GTA logo, no cloned `/VI` page.

CSS variables live in `design-tokens.css`. Do not start from shadcn zinc.

## Color

Page is near-black with a cold blue bias, not pure `#000`.

| Token | Hex | Use |
|---|---|---|
| `--color-bg` | `#111117` | Page, nav scrim base (`body{background:#111117}`) |
| `--color-bg-deep` | `#070810` | Letterbox, overlays |
| `--color-bg-night` | `#0c0d1b` | Deeper night panels |
| `--color-surface` | `#1d1d23` | Cards, raised chrome |
| `--color-dusk-4` | `#2f2e52` | Mid dusk violet |
| `--color-dusk-6` | `#5a5589` | Hover / chip |
| `--color-lilac` | `#ccc2f5` | Soft highlight |
| `--color-text` | `#fdfbff` | Primary type (slight violet white) |
| `--color-text-muted` | `#ffffffb3` | Body secondary |
| `--color-accent` | `#f976b0` | Pre-Order fill |
| `--color-accent-hover` | `#f361a2` | CTA hover |
| `--color-accent-press` | `#eb4c93` | CTA press |
| `--color-cream` | `#fff9cb` | Date / "coming" cream |
| `--color-hairline` | `#ffffff1a` | 1px borders |
| `--color-scrim` | `#111117cc` | Fixed nav radial fade |

Do not use Netflix/Rockstar red `#e50914` as a brand color. That is their chrome, not ours.

Still palettes (for Gemini/ChatGPT prompts, not CSS) live in `_ref/rockstar/catalog.json`: magenta dusk, motel gold neon, turquoise keys, mud wetland, 80s hotel pink/cyan.

## Type

Official faces (do not copy the files):

- Display: GTA Art Deco Regular 400, Medium 500, Bold 700, Condensed Bold 700, Condensed Heavy 900
- Body: Netflix Sans
- Labels: uppercase, tracking about `0.15em`

Legal substitutes (Google Fonts, load on scaffold):

- Display: **Big Shoulders** 700 and 900 (`next/font` export `Big_Shoulders`; Google renamed from Big Shoulders Display). Condensed, heavy, stacked headlines. Fallback Oswald.
- Body: **Inter** 400/500/600. Fallback Helvetica Neue, system-ui.

Scale at `--ratio` 1 / 1.125 / 1.25 / 1.375 (their platform scale):

- Display 64, h1 56, h2 48, h3 40, h4 32, h5 24, h6 20
- Body 16, sm 14, meta 12
- Display leading `0.9`, headlines `1.1`, body `1.3`
- Display tracking `-0.015em`

Hero pattern: two or three lines of condensed heavy, almost touching, mixed case or all caps. Media section titles are smaller condensed plus a numeric count badge.

## Space and chrome

- Space scale is 4px grid: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80
- Max page width token `2560px`
- Nav: fixed, full viewport width, `24px` padding, radial scrim from top (`115% 160% at 50% -50%`)
- CTA: pill `border-radius: 1000px`, pink fill, dark or cream label
- Cards and media tiles: radius 4 to 12px, not squircle-heavy
- Hairlines at 10% white, not grey borders
- Full-bleed heroes. Content columns inset. Media grid is dense, not magazine-airy
- Tap targets 44px. Newsletter inputs `font-size` at least 16px (`mobile-web-ux`)

## Motion

- UI fades: opacity, sometimes scale from `0.96`
- Hero later: `ken-burns-loading` opposite drifts, 24s, `prefers-reduced-motion` kills drift
- Cards: single-image CSS pan/zoom, no `framer-motion`
- Hamburger is a two-line morph (their `g0abma` keyframes). We can use a Font Awesome menu icon instead of cloning that SVG animation

## Patterns to echo

From `/VI`: stacked launch headline, date in cream, Pre-Order pill, "Plays Best On" platform row, slow cinematic crop.

From `/VI/media`: section label + count, Download All text button with arrow, 3-up thumbnail row, "See All", dark full-bleed header image under the title.

## Patterns not to copy

- Rockstar Games wordmark or GTA triangle as logo or favicon
- Trailer compositions as site images
- A homepage so close to `/VI` that it looks official
- Their font files in `public/`

## Prompts

When writing Gemini/ChatGPT prompts, name these CSS tokens and 1 to 3 tagged stills from `catalog.json`. Published art: Vice/Leonida flair, no logos, no recognizable Jason/Lucia likenesses.
