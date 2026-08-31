# CLAUDE.md — Harnett & Roe

A four-section marketing site for a **fictional** bell foundry, built as a
design demonstration. React 18 + Vite, CSS Modules, no backend, deployed to
GitHub Pages.

---

## On opening this repo, run automatically

```bash
npm install && npm run build
```

No need to ask first.

**This build has never actually run end to end.** The environment it was
written in had no network access, so `npm install` was never executed and
Vite never compiled anything. Every check that could be done by reading the
code was done — imports resolve, no class is referenced that isn't defined,
no file exceeds the split threshold, the tuning maths was executed under
Node and verified — but that is not the same as a green build. **Treat the
first build as a real verification step: fix what breaks, re-run until
clean, and do that before anything else you're asked to do.**

Likely failure points, in rough order of probability:

1. **`base` path.** `vite.config.js` sets `base: '/harnett-roe/'` for GitHub
   project Pages. Dev works regardless; production 404s every asset if the
   repo is named anything else. Also, `index.html` hardcodes
   `/harnett-roe/favicon.svg` — change both together.
2. **Fonts 404 in the network tab.** Expected. The `.woff2` files are not in
   the repo and cannot be — see `public/fonts/README.md`. The fallback stacks
   carry the site. This is a documented gap, not a bug to chase.
3. **`color-mix()` in `SiteHeader.module.css`.** Has an opaque fallback
   declaration above it. If the header ever renders transparent, the fallback
   was removed.
4. **CSS Modules class typos.** They fail silently — `styles.foo` on an
   undefined class returns `undefined` and the element renders unstyled with
   no error. One of these (`Hero.module.css .copy`) was already caught and
   fixed. Re-run that check after any styling change:
   ```bash
   # every styles.X in a .jsx must exist in its sibling .module.css
   ```

---

## What you can NOT do here, even if asked

- **Download the fonts.** No network access. Name the manual step
  (`public/fonts/README.md`) rather than working around it — and in
  particular, do not "solve" it by adding a Google Fonts `<link>`. That was
  rejected on purpose; see Intentional decisions below.
- **Connect the repo to GitHub Pages.** Someone has to set
  Settings → Pages → Source to **GitHub Actions** by hand, once. The workflow
  cannot do this for itself and will fail confusingly until it's done.
- **Push to `main`.** Every push to `main` deploys. Work on a branch.
- **Commit without `package-lock.json`.** CI runs `npm ci`, which exits
  immediately if the lockfile is absent or out of sync with `package.json`.
  Run `npm install` locally and commit the lockfile it produces.

---

## Architecture

```
src/
  data/       Content as plain arrays. Editable without touching JSX.
  lib/        Pure functions. No React, no DOM. Node can run these directly.
  hooks/      All state and all browser APIs live here.
  components/ Markup only. Each has a sibling .module.css.
  styles/     tokens.css, reset.css, fonts.css.
```

The one rule worth protecting: **`src/lib/tuning.js` has no React import and
should never gain one.** It is the only part of the project that can be
tested by running it, and that is exactly why the frequencies are derived
there rather than typed into `casts.js`.

`App.jsx` composes and nothing else. If it grows a condition, that condition
belongs in a hook.

### Non-obvious choices

- **`data/commission.js` is not in the approved spec.** It was added during
  the build to keep `Commissioning.jsx` under the line limit. Deliberate.
- **`useDrawOnMount` was in the spec and is not in the code.** It had no job:
  a CSS animation runs on element mount, and React re-renders don't remount,
  so the hook would have guarded against nothing. Removed rather than shipped
  as ceremony. (React StrictMode does remount once in dev, which replays the
  900ms draw a single time. Expected. Not a bug, don't "fix" it.)
- **`--dir` in `tokens.css` is currently unused.** There is no `translateX`
  in the project yet. It exists so a future RTL pass has the sign token
  already in place instead of hunting for hardcoded directions. Keep it.

---

## Intentional decisions — do not revert without asking

| Decision | Why |
|---|---|
| **CSS Modules, not Tailwind** | A declared token system needs to be enforceable. `grep` for a hex in a `.module.css` finds every violation; `text-[#1a5c4e]` in a utility soup reads as normal. |
| **No service worker / not a PWA** | A brochure site has no offline use case and nothing to install. A service worker would add a cache-invalidation failure mode where visitors see a stale page after deploy, in exchange for nothing. |
| **No Firebase, no Netlify** | No API key, no user data, no auth. GitHub Pages is the correct host. Adding either would be infrastructure with no job. |
| **Self-hosted fonts, not the Google CDN** | The CDN sends every visitor's IP to a third party in exchange for nothing. This is the reason the fonts are a manual step; the manual step is the cost of the decision, not an oversight. |
| **`mailto:`, not a contact form** | A form with no server behind it is a button that lies. A real form would pull Netlify back into the stack and move this project from "nothing at risk" to "handles submitted personal data". |
| **Numbered markers on the casting sequence** | Numbered eyebrows are normally decoration pretending to be structure. Here the content genuinely is a sequence — stage 06 cannot precede 05 — so the exception applies. Rendered as an `<ol>` so it's true for assistive tech too. |
| **`stroke-dashoffset` animation in `BellDrawing`** | Violates "animate only transform and opacity". There is no transform that makes a line appear drawn. Paint-only, a handful of static paths, once on mount, never during scroll. Do not "fix" this into a fade. |
| **Physical `left`/`right` in `PartialRow.module.css`** | The only physical direction properties in the project. Deliberate — see RTL below. |
| **`900px` literal in media queries** | Media queries cannot read CSS custom properties. This is a language limitation, not an escaped token. One breakpoint, no tablet layout. |
| **Five invented bells, kept** | The catalogue is the fictional brand's own product list on a site that declares itself fictional in the footer of every screen. Testimonials are different in kind — a credibility claim sourced to a third party — so those stay an empty labelled placeholder even in a demo. Do not fill it in. |

---

## The declared visual system

Approved in the spec. Pasted here verbatim so the next session doesn't
re-derive it from the rendered code and start the drift over. The full
source of truth is `src/styles/tokens.css`.

### Palette — five families, derived in OKLCH

| Token | OKLCH | Hex | Allowed to appear |
|---|---|---|---|
| `--ink` | `0.240 0.018 165` | `#17221D` | All body text, drawing strokes |
| `--ink-soft` | `0.455 0.014 165` | `#505955` | Secondary text, captions, annotations |
| `--ground` | `0.951 0.009 150` | `#EBF1EC` | Page background |
| `--paper` | `0.985 0.005 150` | `#F8FBF8` | Cards, records, the ladder panel |
| `--rule` | `0.845 0.012 160` | `#C6CFC9` | Decorative dividers only |
| `--rule-strong` | `0.600 0.015 160` | `#79837D` | Anything bounding a control |
| `--verdigris` | `0.550 0.075 175` | `#3B806F` | Large text, icons, untuned bars |
| `--verdigris-deep` | `0.430 0.070 175` | `#1A5C4E` | Links, eyebrows, small coloured text |
| `--bronze` | `0.580 0.105 78` | `#9C7225` | **Reserved:** tuned-partial markers, stage numbers |
| `--bronze-wash` | `0.930 0.030 80` | `#F3E6D2` | Tuned-bar fill, reduced-motion flash |

**Standing warning:** `--bronze-wash` is a warm cream, one hue-step from the
default generated-page look (cream + serif + clay accent). It is confined to
data fills a few hundred pixels wide. **If it ever becomes a section
background, that is a regression, not a restyle.** `--ground` is cool and
green-cast partly to keep this site off that template.

### Contrast contract — computed WCAG 2.1, not estimated

A pair not in this table is not an approved pair.

| Foreground on background | Ratio | Cleared for |
|---|---|---|
| `ink` / `ground` | 14.22:1 | Body text |
| `ink` / `paper` | 15.69:1 | Body text |
| `ink` / `bronze-wash` | 13.29:1 | Body text |
| `ink-soft` / `ground` | 6.28:1 | Body text |
| `ink-soft` / `paper` | 6.93:1 | Body text |
| `verdigris-deep` / `ground` | 6.79:1 | Body text |
| `verdigris-deep` / `paper` | 7.49:1 | Body text |
| `verdigris-deep` / `bronze-wash` | 6.34:1 | Body text |
| `verdigris` / `paper` | 4.47:1 | **Large text & UI only** |
| `verdigris` / `ground` | 4.06:1 | **Large text & UI only** |
| `bronze` / `paper` | 4.17:1 | **Large text & UI only** |
| `bronze` / `ground` | 3.78:1 | **Large text & UI only** |
| `rule-strong` / `ground` | 3.41:1 | Control borders |
| `rule` / `ground` | 1.39:1 | **Decorative dividers only** |

`verdigris` and `bronze` must never carry body copy. That's why
`verdigris-deep` exists.

### Type

- **Display** — Fraunces (variable, `SOFT` 20, `WONK` 1), 400/600. Headings,
  hero, and inscriptions set uppercase at `0.18em` tracking.
- **Body/UI** — Archivo, 400/500/600.
- **Data** — IBM Plex Mono, 400/500. **Every figure on the site** — Hz, cents,
  kg, mm, °C, years — is mono. That split is the tuning-book vernacular and
  should hold for anything added later.
- A fourth face (Cinzel, inscriptional Roman capitals) was considered and cut.
  Three faces already carry three jobs.
- Scale, 1.25 ratio: 12 · 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61 · 76.
  Hero: `clamp(2.75rem, 7vw, 4.75rem)`. Body never below 16px.

### Spacing, radius, elevation

- 4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. No value outside it.
- Radius: **3px, uniform.** One strategy, not per-component.
- Elevation: three levels with meanings — 0 in flow, 1 a discrete record,
  2 something above content. Not "shadows I liked".

### Motion

The site has **exactly two** pieces of authored motion. Everything else is
hover, focus, and press state. Scroll-reveal on every section was considered
and cut — it's the tic that makes a page read as generated.

| Moment | Frequency | Spec |
|---|---|---|
| Hero drawing strokes in | Once per visit | `stroke-dashoffset`, 900ms, `--ease-out`, 60ms stagger × 5 groups |
| Ladder retunes on selection | Occasional | `transform: scaleX`, 260ms, `--ease-out`, 40ms stagger × 5 bars |
| Press feedback | Constant | `scale(0.97)`, 120ms |
| Hover colour | Constant | 160ms ease, gated behind `(hover: hover) and (pointer: fine)` |
| Focus ring | — | 2px `verdigris-deep`, 2px offset, **never animated** |

The ladder uses a **transition, not a keyframe**, so clicking through four
bells quickly retargets smoothly instead of restarting.

**Reduced motion means gentler, not absent.** The drawing renders complete;
the bars snap, and a one-shot 100ms flash element mounts over the ladder so
the person still learns that something happened.

---

## RTL — judgement calls, recorded

The site is English and LTR. CSS is nonetheless written with logical
properties throughout (`inset-inline-start`, `margin-inline`, `text-align:
start`), which costs nothing and means a Hebrew mirror would be a small job
rather than a rewrite.

**Two decisions are already made. Do not re-litigate them silently:**

1. **The cents axis does not mirror.** It is a numeric axis — sharp to the
   right, flat to the left. Numeric axes keep convention rather than
   following reading order. This is why `PartialRow.module.css` is the only
   file in the project using physical `left:` / `right:`, and the comment
   there says so.
2. **Row order and stagger *would* mirror**, since they follow reading order.
   Not implemented, because there is no RTL mode yet.

The audit that keeps this honest: `grep -rnE '(left|right):' src --include=*.css`
should return **only** `PartialRow.module.css`. Any other hit is either a new
deliberate exception that needs documenting here, or a bug. There is no third
category.

---

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # production build to dist/
npm run preview   # serve dist/ locally — check the base path here, not in dev
```

`npm run preview` is the only local way to catch a broken `base` path.

---

## Deployment

- **Automatic:** push to `main` → `.github/workflows/deploy.yml` → Node 22,
  `npm ci`, `npm run build`, upload `dist/`, deploy to Pages.
- **One-time human step:** Settings → Pages → Source → **GitHub Actions**.
  Nothing in this repo can do that, and the workflow fails unhelpfully until
  it's done.
- **Not automatic:** the font files. See `public/fonts/README.md`.
