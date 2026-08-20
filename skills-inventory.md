# Skills inventory (companion site)

**Repo folder:** `gta_vi` (renamed from `gta_iv` on 2026-08-19).
**Product spec:** [gta6-companion-site-spec.md](gta6-companion-site-spec.md)

Skill names in spec section 0 and `.cursor/rules/project.mdc` are the real ones. Do not copy skill bodies into the repo. Tokens and private scrape exist. Next checkpoint is scaffold.

---

## Status (2026-08-19)

Done:

- Inventory at repo root.
- Folder is `/Users/ez/local_projects/gta_vi`.
- Spec **SKILLS TO INVOKE** rewritten (Ken Burns hero vs card split, add / later / skip).
- `.cursor/rules/project.mdc` (`alwaysApply: true`).
- Thin project skill `.cursor/skills/vice-visual-language/SKILL.md`.
- Higgsfield is out. Ed generates in Gemini and ChatGPT.
- Private `_ref/rockstar/` image packs + `catalog.json`.
- `design-language.md` and `design-tokens.css` measured from `/VI` CSS.

Not done (next checkpoint):

1. Scaffold Next.js on those tokens. Nav/footer via 21st.dev with cleanup pass. `ASSETS.md` placeholders.

Do not invoke 3D skills unless Ed greenlights a post-SEO hero.

---

## What is already right in the spec

- Commercial + ads => Vercel Pro, original art only, nominative naming, no leaks.
- Build order: `/release-date` and `/pc-release-date` before the Ken Burns home hero.
- Asset policy: placeholders + `ASSETS.md`, Ed supplies finals, no inline SVG art.
- Countdown and wallpaper gallery built by hand, not 21st.dev.

---

## What is wrong in the spec skill list

Section 0 currently says:

```
SKILLS TO INVOKE
- ken-burns skill
- image-prompt skill
- mobile-ui / desktop-ui skills
```

Those names do not match anything on disk.

| Spec name | Actual skill | Issue |
|---|---|---|
| `ken-burns` | `ken-burns-loading` | Name mismatch. The skill is GTA V loading plates (bg + keyed character, opposite drifts), not a generic card pan/zoom. |
| `image-prompt` | `reference-locked-visual-prompts` | Name mismatch. This is the skill for a consistent original-art set. |
| `mobile-ui` / `desktop-ui` | `mobile-web-ux` only | `desktop-ui` does not exist. `mobile-web-ux` already covers desktop via `(hover: hover) and (pointer: fine)`. |

Ken Burns on **cards** should not pull the full plate stack unless Ed supplies two identically framed plates per card. Default: hero + wallpaper plates use `ken-burns-loading`; cards use a single-image CSS pan/zoom with reserved dimensions (no `framer-motion`).

---

## Full inventory

Personal skills in `~/.cursor/skills/` plus Vercel plugin skills already available in Cursor.

```mermaid
flowchart TD
  spec[Spec section 0]
  always[Always invoke]
  later[Later optional]
  skip[Skip unless greenlit]
  spec --> always
  spec --> later
  spec --> skip
  always --> ken[ken-burns-loading]
  always --> prompts[reference-locked-visual-prompts]
  always --> mobile[mobile-web-ux]
  always --> favicon[favicon-tab-url]
  always --> human[humanizer]
  always --> next[nextjs plus shadcn]
  later --> blink[mascot-blink]
  later --> perf[web-perf]
  later --> vercel[vercel-cli env-vars]
  skip --> webgl[liveplate emblem glb blender]
```

### Add now (wire into the spec and `.cursor/rules/project.mdc`)

- **ken-burns-loading** — Home hero and `/wallpapers` only, after Ed delivers bg + fg plates. Preview HTML before product UI. Respect `prefers-reduced-motion`.
- **reference-locked-visual-prompts** — Prompts Ed uses to generate original Vice/Leonida art. Lock geometry from one canonical sheet. Never describe Rockstar characters, logos, or leaked maps.
- **mobile-web-ux** — All layout. iPhone Safari first: `dvh`, safe-area, 44pt targets, no hover-only UI, newsletter inputs `font-size >= 16px`. This replaces both ghost UI skills.
- **favicon-tab-url** — Real raster favicon from Ed’s 1:1 mark, per-route tab titles, canonical URLs, OG with absolute production image URLs. Matches spec section 4.2. Still no Rockstar marks, no handmade SVG.
- **humanizer** — News summaries, FAQ copy, meta descriptions. Site value is original commentary; AI-sounding bulk copy is both a Google scaled-content risk and a voice problem. Hard rule in that skill: no em/en dashes in copy.
- **nextjs** (plugin) — App Router, `generateMetadata`, `sitemap.ts` / `robots.ts`, ISR, no client fetch for content pages.
- **shadcn** (plugin) — After 21st.dev, for Radix primitives listed in the dependency guard. Still run the lucide / SVG / placeholder cleanup pass.
- **react-best-practices** (plugin) — After multi-file TSX edits.

`create-rule` is a one-time tool to write the project rule. It is not an ongoing invoke target.

### Later (name in the spec as optional, do not invoke on scaffold)

- **mascot-blink** — Only if Ed delivers three pixel-aligned original PNGs (open / mid / closed). Footer or empty-state, not on SEO pages that need a clean LCP.
- **web-perf** — CWV pass before mid-October. Needs Chrome DevTools MCP (`chrome-devtools-mcp`), which is not configured yet.
- **verification** — Countdown CLS, newsletter submit, FAQ routes once those exist.
- **env-vars** + **vercel-cli** + **deployments-cicd** — When linking Vercel Pro, GA4, and the email provider. Not day-one code.
- **next-upgrade** — Spec locks Next.js 15. On scaffold, create with current `create-next-app` and only use this skill if a major bump is required. Do not freeze 15 if the installer ships 16.
- **Higgsfield MCP** (not a skill) — Out. Ed generates original art in Gemini and ChatGPT from agent-written prompts.
- **Figma MCP** — Only if you want a design file first. Spec currently says 21st.dev is the first resort for components; leave Figma out unless you ask.

### Skip unless you explicitly greenlight 3D

These fight the mid-October crawl deadline (JS/WebGL tax, LCP, hydration). Legal is fine if the mesh is original; timing is not.

- **liveplate** — 2D cutout + GLB twin. Needs original GLB + PNG, plus `glb-optimize`.
- **webgl-product-runtime** — R3F budget. Only if a live mesh ships.
- **glb-optimize** — Only when a mesh exists.
- **emblem-cursor-follow** — 3D logo look-at. Conflicts with “no GTA wordmark as logo,” and adds a canvas to every page if used in the nav.
- **blender-mcp** — DCC for product meshes. Out of scope for a fact site.

If you later want one 3D beat, the only sane slot is an **opt-in** home hero after steps 1–6 in spec section 7 ship. Never always-on look-at in the layout chrome.

### Do not invent

- No new `desktop-ui` skill. `mobile-web-ux` already splits hover vs touch.
- No project copy of the 3D skills “just in case.”
- Do not add auth, comments, CMS, or database skills. Spec section 3.2 / 6 already forbids those.

---

## How skills get onto the project

Done 2026-08-19: spec section 0, `.cursor/rules/project.mdc`, thin `.cursor/skills/vice-visual-language/SKILL.md`. Skill bodies stay in `~/.cursor/skills/`.

---

## Spec nits (skills adjacent, not a rebuild)

- **Next.js 15** — Treat as “App Router + TS,” not a frozen major. Scaffold with current `create-next-app`.
- **Contentlayer** — Spec says Contentlayer or an `fs` loader. Prefer a small `fs` + MDX loader; Contentlayer is extra moving parts for ~10 FAQ pages and a news folder.
- **21st.dev** — MCP, not a skill. Keep as first resort. Watch `lucide-react` after every generation (already in the spec).
- **OG / favicon** — `favicon-tab-url` plus Ed’s assets. Agent still does not generate OG art.

Default: wire **add now** only. List **later** and **skip** in the spec so a future session does not mount Three.js on `/release-date`.
