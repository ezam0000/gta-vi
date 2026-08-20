# GTA 6 Companion Site: Build Spec

**Owner:** Ed
**Stack:** Next.js 15 (App Router) + TypeScript + Tailwind, deployed on Vercel Pro
**Editor:** Cursor
**Hard deadline:** content live and indexed by mid-October 2026
**Launch event:** November 19, 2026

---

## 0. Rules for the coding agent

This section is mirrored in `.cursor/rules/project.mdc` (`alwaysApply: true`). Point at real skill files in `~/.cursor/skills/`. Do not copy skill bodies into the repo.

```
ASSET POLICY (NON-NEGOTIABLE)
- Do NOT generate, draw, or inline any SVG artwork, illustrations,
  logos, background patterns, gradient meshes, dividers, or
  placeholder images.
- Do NOT use AI-generated image URLs, Unsplash, picsum, placehold.co,
  or any external image host.
- ALL icons come from Font Awesome only.
- For every image the layout needs, render a placeholder <div> with:
  data-asset-slot="<slug>", explicit width/height, aspect-ratio,
  and a neutral background. No content inside it.
- Append every placeholder to /ASSETS.md with: slot name, page,
  purpose, exact pixel dimensions, aspect ratio, and whether it is
  a static image or a Ken Burns pan/zoom target.
- Ed supplies all final assets. Never substitute.
- Agent writes Gemini/ChatGPT prompts only. Ed generates outside
  Cursor. Do not call Higgsfield for site art.

DESIGN LANGUAGE
- Follow design-language.md and design-tokens.css (measured from /VI CSS).
- Match the official VI site family (color, type, density, motion,
  chrome). Do not clone Rockstar wordmarks or a layout so close
  it reads as official.
- Tailwind starts from those tokens, not default shadcn zinc.

SKILLS TO INVOKE
Always (read the named skill before the matching work):
- ken-burns-loading: home hero and /wallpapers only, after Ed
  delivers identically framed bg + fg plates. Preview HTML first.
  Respect prefers-reduced-motion. Cards use a single-image CSS
  pan/zoom with reserved dimensions. No framer-motion.
- reference-locked-visual-prompts: paste-ready prompts Ed runs in
  Gemini or ChatGPT. Lock geometry from one canonical sheet. Name
  tagged _ref stills to attach. Never describe Rockstar characters,
  logos, or leaked maps in anything that ships.
- mobile-web-ux: all layout. iPhone Safari first (dvh, safe-area,
  44pt targets). Replaces the old mobile-ui / desktop-ui names.
- favicon-tab-url: raster favicon from Ed's 1:1 mark, per-route
  titles, canonical URLs, OG with absolute production image URLs.
- humanizer: news, FAQ, meta. No em or en dashes in copy.
- nextjs, shadcn, react-best-practices (Cursor plugin skills).
- vice-visual-language (project skill): tokens + tagged refs.

Later, do not invoke on scaffold:
- mascot-blink, web-perf, verification, env-vars, vercel-cli,
  deployments-cicd, next-upgrade.

Skip unless Ed greenlights 3D after SEO steps 1 to 6 ship:
- liveplate, webgl-product-runtime, glb-optimize,
  emblem-cursor-follow, blender-mcp.

UI COMPONENT SOURCING
- Use the 21st.dev MCP as the FIRST resort for any UI component:
  nav, hero shell, cards, tables, tabs, footer, CTA, newsletter form,
  comparison table, accordion (FAQ).
- Search the 21st catalog before generating. Prefer an existing
  catalog component over a fresh generation.
- Use search_logo ONLY for platform/retailer marks on the editions
  page (PlayStation, Xbox, Amazon). NEVER for Rockstar or GTA marks.
- Do NOT use 21st.dev for icons.

MANDATORY POST-GENERATION PASS
Every component returned by 21st.dev must be cleaned before commit:
1. Remove lucide-react imports and every lucide component. Replace
   with Font Awesome via @fortawesome/react-fontawesome +
   @fortawesome/free-solid-svg-icons.
2. Delete all inline <svg> elements. Replace with a
   data-asset-slot placeholder div or a Font Awesome icon.
3. Remove all placeholder <img> src values and external image hosts.
   Replace with data-asset-slot placeholders.
4. Log every new placeholder to /ASSETS.md.
5. Reconcile Tailwind classes against mobile-web-ux before committing.

DEPENDENCY GUARD
Allowed from generated code: radix-ui primitives,
class-variance-authority, clsx, tailwind-merge.
Rejected: lucide-react, react-icons, framer-motion, heroicons,
any icon package other than Font Awesome.

CONTENT SAFETY
- Never reference, embed, link to, or describe leaked or
  pre-release footage, datamines, or leaked map images.
- Never use Rockstar/Take-Two screenshots, key art, character
  renders, logos, or wordmarks anywhere in the published site
  or committed public/ assets, including OG images, favicons,
  and metadata.
- Private gitignored _ref/rockstar/ stills are generation
  references only. never_ship. Do not copy them into public/.
```

**Watch item:** `lucide-react` gets pulled in silently on nearly every 21st.dev generation. Once it lands in `package.json`, subsequent generations keep using it because the agent sees it as available. Check after every generation.

---

## 1. Legal posture

This shapes the entire build. Read before writing code.

### The core constraint

Rockstar's official policy states that Take-Two generally does not object to fans using its materials for non-commercial use, and defines non-commercial explicitly as not making money through the material and not using it to promote a product or service. The policy further notes it is intended for occasional, non-commercial use by individual members of the fan community, with commercial licensing handled case by case through `copyright@take2games.com`.

**An ad-monetized site is commercial. The fan policy does not cover it.** This is why the site is built on original assets and facts rather than game media.

### Do not use

- Any Rockstar screenshot, trailer still, key art, character render, or map image
- The GTA or Grand Theft Auto wordmark or logo as your logo or favicon
- "GTA" or "gta6" in the domain name (trademark exposure, and it invites a takedown request)
- Leaked or pre-release footage of any kind. Rockstar names this as an automatic takedown regardless of how the material was obtained. No leaks section, no datamine coverage, no leaked map renders
- Anything implying official affiliation or endorsement

### Safe to use

- **Facts.** Dates, prices, editions, platforms, file sizes, preload windows. Facts are not copyrightable
- **Official YouTube embeds** of trailers and the Extended Look. Embedding is the sanctioned route
- **Your own original artwork** in a Vice City / Miami neon aesthetic, containing no Rockstar characters, logos, or recognizable copyrighted elements
- **Original written commentary and analysis**
- **Outbound links** to Rockstar Newswire as citation

### Required on every page

Footer disclaimer:

> Not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. All trademarks are the property of their respective owners.

> Artwork on this site is independently created. It is not official Grand Theft Auto VI material and does not appear in the game.

Naming convention is nominative use only. The site is "a fan site about Grand Theft Auto VI," never "GTA6 Official Hub." Chrome mark is `SITE_NAME` ("Fan site") until a coined domain name exists. Do not use GTA, GTA VI, or the Grand Theft Auto wordmark as the header or footer brand. Body copy may name the game. Pink CTA label is "Official stores," never "Pre-Order."

### Domain

Coin a name from the setting rather than the franchise. Leonida-flavored or Vice-flavored, with no trademarked term in the string.

---

## 2. Timeline

You have roughly 13 weeks.

| Date | Event | Implication |
|---|---|---|
| Aug 27, 2026 | Extended Look episodes drop | Traffic spike #1, first real test |
| Sept to Oct 2026 | SEO indexing window | Content must already be live and aging |
| Nov 12, 2026 | Preload opens for preorders | Traffic spike #2 |
| Nov 19, 2026 | Launch on PS5 and PS5 Pro | Peak |
| TBD | PC release date still unannounced | Best evergreen page on the site |

Pages published after roughly mid-October will not rank in time. Ship thin and early, then deepen. Indexing lag is the real deadline, not launch day.

---

## 3. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 15 App Router, TypeScript | Static generation with ISR |
| Hosting | **Vercel Pro ($20/mo)** | See section 3.1. Custom domain from day one |
| Content | MDX in-repo (`fs` + MDX loader) | No CMS, no database, no Contentlayer |
| Styling | Tailwind | Breakpoints per `mobile-web-ux`. Tokens from `design-tokens.css` |
| Components | 21st.dev MCP + shadcn/ui + Radix | Post-generation pass required |
| Icons | Font Awesome only | Tree-shaken imports, never the kit CDN script |
| Analytics | GA4 | Not optional, see section 5 |
| Email | ConvertKit or Buttondown | Collecting from week one |

### 3.1 Vercel plan requirement

Vercel's Fair Use Guidelines restrict Hobby teams to non-commercial personal use and define commercial usage as any deployment used for financial gain, explicitly including the inclusion of advertisements such as Google AdSense. Affiliate links fall under the same definition.

**You need Pro.** Alternatively, Netlify's free tier and Cloudflare Pages both permit commercial use, if you want to defer the $20/mo. Never serve ads on a `*.vercel.app` subdomain.

### 3.2 Do not use

Client-side data fetching for any content page, a headless CMS, an ORM, a database, auth, or user accounts. Each is a liability on a site whose entire value is being static, fast, and crawlable.

### 3.3 21st.dev MCP setup check

The Magic backend was superseded by the unified 21st MCP and all old API keys were reset. An existing `@21st-dev/magic` config runs through a compatibility proxy, but the recommendation is a fresh key from `21st.dev/mcp` and switching to `npx @21st-dev/cli@latest init`.

The old `/ui` and `/21` trigger phrases were a convention of the legacy tool descriptions, not the protocol. Use plain natural language: ask the agent to search 21st for components, or to generate one.

Verify the connection returns real results before building around it. As of a May 2026 review, the npm packages had not been updated in roughly eleven months and the last repo commit was February 17, 2026. Usable, but do not make it load-bearing.

---

## 4. Page architecture

Each route is a discrete SEO target. Build in this order.

| # | Route | Purpose |
|---|---|---|
| 1 | `/` | Countdown to Nov 19, 2026 in visitor local time. Hero with Ken Burns treatment |
| 2 | `/release-date` | Highest-volume query in the niche. Answer in the first sentence, above the fold, in plain text |
| 3 | `/pc-release-date` | Separate page. Unanswered questions rank well and update-worthy pages accrue links |
| 4 | `/editions` | Standard vs Ultimate, prices per platform. This is the affiliate page |
| 5 | `/wallpapers` | Original art only. Multiple resolutions. Real download endpoints so you can count them |
| 6 | `/trailers` | Official YouTube embeds with your own written breakdowns. The commentary is the indexable part |
| 7 | `/news` | Original 150 to 300 word summaries linking to the primary source. Never republish, never scrape |
| 8 | `/faq/[slug]` | One page per long-tail question. Map size, setting, protagonists, price, preorder bonuses, system requirements |

### 4.1 Countdown implementation

Compute from a fixed UTC timestamp, resolve to the visitor's timezone client-side, hydrate after paint so the static HTML still indexes. Reserve exact dimensions to avoid layout shift. Build this by hand, not via 21st.dev.

### 4.2 Technical SEO checklist

- `generateMetadata` on every route, unique title and description
- JSON-LD: `VideoGame` schema on the release date page, `FAQPage` on FAQ routes, `BreadcrumbList` sitewide
- `app/sitemap.ts` and `app/robots.ts`, both generated
- Canonical URLs on every page
- OG images sourced from Ed's assets per the asset policy
- Core Web Vitals: no CLS on the countdown, `next/image` with explicit dimensions on every asset slot

### 4.3 Where 21st.dev earns its keep

**High value:** editions comparison table, FAQ accordion, newsletter capture block, news card grid, nav, footer.

**Build by hand:** the countdown (hydration and CLS requirements) and the wallpaper gallery (entirely asset slots and Ken Burns treatment). Hero and wallpaper plates use `ken-burns-loading` only when Ed supplies two identically framed plates. Cards use a single-image CSS pan/zoom.

---

## 5. Monetization

### Phase 1 (now to 25k pageviews/month)

Google AdSense. Low RPM but instant approval, and it establishes ad revenue history. Amazon Associates on the editions page, with realistic expectations (see below).

### Phase 2 (25k+ pageviews/month)

**Raptive.** Entry threshold dropped to 25,000 monthly pageviews, requiring at least 50% of traffic from the US, UK, Canada, Australia, or New Zealand. This is the realistic target and a large RPM jump over AdSense. A GTA audience skews heavily US, so the geo requirement is not a problem.

**Mediavine Journey** now starts around 1,000 sessions per month, so apply early. The main Mediavine network moved to a revenue-based model requiring roughly $5,000 in annual ad earnings.

**Ezoic:** verify before counting on it. One 2026 report says the requirement rose to 250,000+ monthly active users for new publishers as of February 19, 2026, which contradicts the older "no minimum" guidance still circulating. Check Ezoic's own site.

### Affiliate reality check

Physical video games and consoles sit at roughly 1% on Amazon Associates. That is about $0.70 on a $70 copy. The 20% "Amazon Games" rate widely quoted refers to Amazon's own digital titles, not GTA. Peripherals and electronics are 1% to 3%.

**Affiliate is not the play here.** Ads plus the email list are. Verify current rates in Associates Central rather than third-party tables, which go stale.

### Email list

The only asset that survives launch. Traffic will collapse in December once curiosity is satisfied. A list built in September is what you still own in February.

### Cost floor

$20/mo Vercel Pro plus domain. On AdSense alone that needs roughly 15k to 25k monthly pageviews just to break even. Reaching Raptive is what makes the project worth doing.

### GA4 requirement

Ad networks measure eligibility in GA4 sessions. Install it before you have traffic so you have clean historical data when you apply.

---

## 6. Explicitly out of scope

- Leaks, datamines, or reposted pre-release footage
- A map explorer built on Rockstar map imagery. Only viable if Ed draws an original stylized map
- Scraping rockstargames.com to republish news, copy, or media on this site
- Shipping Rockstar screenshots, key art, or character stills in `public/` or git
- AI-generated images of GTA characters or scenes on the published site. Both an IP problem and a Google scaled-content problem. Private `_ref` stills may be attached when Ed generates original art in Gemini or ChatGPT. Outputs that ship must not show recognizable Rockstar characters, logos, or leaked maps
- Higgsfield for site art. Ed generates externally
- Programmatic mass-generated FAQ pages. Google's spam policies target this pattern directly, and a manual action on a site with a three-month window is unrecoverable
- Social features, comments, forums. Moderation load with no revenue
- Any user accounts, login, or personalization

---

## 7. Build order

0. Wire skills, copy VI design language into tokens, private image-ref scrape (gitignored)
1. Repo scaffold, Tailwind on those tokens, Font Awesome, `ASSETS.md`
2. Layout shell: nav and footer via 21st.dev, cleaned per the post-generation pass
3. `/release-date` and `/pc-release-date`. Ship these first, they are the SEO engine
4. GA4, sitemap, robots, JSON-LD
5. Newsletter capture in the footer sitewide
6. `/faq/[slug]` with the first 8 to 10 questions
7. `/editions` with affiliate links
8. `/news` with MDX pipeline
9. Home countdown and hero
10. `/trailers`
11. `/wallpapers` last, once Ed's asset pipeline is producing

Steps 1 through 6 must land before mid-October. Step 0 is the prerequisite.

---

## 8. Sources

| Claim | Source |
|---|---|
| Launch date, Nov 19 2026 | Rockstar Newswire, `rockstargames.com/newswire` |
| Platform and edition facts | PlayStation store listing, `playstation.com` |
| Fan content / non-commercial policy | Rockstar Support, "Policy on posting copyrighted Rockstar Games material," updated Jan 10 2025 |
| Licensing contact | `copyright@take2games.com` |
| Hobby plan commercial restriction | `vercel.com/docs/limits/fair-use-guidelines` |
| Raptive 25k threshold | Search Engine Journal, Oct 2025 |
| Mediavine Journey / revenue model | Industry coverage, Nov 2025 to Jun 2026. Verify at mediavine.com |
| Ezoic threshold change | Third-party report, Apr 2026. **Verify at ezoic.com before relying on it** |
| Amazon commission rates | Verify in Associates Central. Third-party tables go stale |
| 21st.dev MCP tools and migration | `mcpservers.org/servers/21st-dev/magic-mcp`, `21st.dev/mcp` |

Anything in this table marked verify should be re-checked before you make a decision that depends on it.
