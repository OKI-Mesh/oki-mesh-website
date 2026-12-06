# OKI Mesh website design standard

The bar for every page is **/map-the-mesh/**. When you build or redo a page, match it.
This file says how, at a high level. The theme lives in `themes/okimesh-radio/`.

## 1. What every page should feel like

- **Real, not stock.** Show the actual network: real MeshMapper/CoreScope screenshots,
  real app screens, real places (Batesville, I-74). No stock photos, no clip art.
- **Show it working in the first screen.** Headline + one-line pitch + primary button on
  the left, a real picture of the thing on the right (map, phone, node).
- **One job per section.** Each section answers one question ("Why it matters", "How it
  works", "Start in 4 steps") and ends with something to do.
- **Do, don't just read.** Where it helps, give people something to tap: a checklist, a
  tap-through explainer, copy buttons, search. Never decoration for its own sake.
- **Plain words.** Short sentences, no jargon without a one-line explanation. Say what
  to tap, using the app's exact labels in **bold** (e.g. **Controls → Hybrid Mode**).
- **Honest.** No made-up numbers, quotes or claims. If a fact isn't confirmed, it doesn't go up.

## 2. Page structure (landing pages)

1. **Hero**: mono eyebrow (`MAP THE MESH // WARDRIVE`), big two-line headline with the
   second line in `text-signal`, lede, `btn-primary` + `btn-secondary`, a small mono
   "facts" line, and a real image in a bordered frame on the right.
2. **Numbered sections** with the section label: `<div class="seclabel"><span class="rule"></span>01 · WHY IT MATTERS<span class="rule"></span><span class="tag">3 REASONS</span></div>`.
3. **Alternate backgrounds**: plain `section` → `section bg-surface/40 border-y border-border` → plain.
4. **One full-bleed image band** per landing page (edge-to-edge picture, gradient,
   big one-line statement + button) to break up the boxes.
5. **Questions** (accordion) near the end, linking to `/faq/` and the wiki for more.
6. **Final call to action** box with a faded real map behind it, primary + secondary button.

Simple content pages (Coverage, Network View, Partners) use the shared `single.html`
look but follow the same rules: eyebrow, clear title, real visual near the top,
a "what to do next" ending.

## 3. Visual language

- **Colors**: only theme tokens: `bg`, `bg-2`, `surface`, `border`, `border-bright`,
  `text`, `muted`, `faint`, `signal` (accent), `amber` (warnings/safety), `on-signal`.
  Coverage colors are the MeshMapper six (see `data/wardrive.yaml → squares`); use them
  only to mean coverage.
- **Type**: IBM Plex Sans for reading, IBM Plex Mono for labels, eyebrows, buttons,
  codes and numbers. Headlines `font-bold tracking-tight`, sized with `clamp()`.
- **Shapes**: square edges and 1px borders. Card grids use `gap-px bg-border border
  border-border` so cells share hairlines. Rounded corners only on phone screenshots.
- **Glow**: `shadow-[0_0_40px_-12px_var(--color-signal)]` marks the one recommended
  thing in a group (e.g. Hybrid). Use it once per section at most.
- **Motion**: one purposeful animation per section at most (ping rings, dashes). Always
  turn it off under `prefers-reduced-motion`.

## 4. Images

- **Format**: WebP in `static/images/<page>/`, phone shots 600px wide, maps up to
  1600px. Status bars cropped off. Aim for under ~200 KB each.
- **Phone screenshots**: rounded frame, `border-border-bright`, dark app theme.
- **Maps**: crop off app toolbars; zoom so squares are crisp.
- **Privacy**: no home locations, no names on leaderboards without permission.
- **Alt text**: say what the picture shows and why it matters, not "screenshot".
- **Share image**: landing pages set `ogImage:` in front matter (1200×630 JPG).

## 5. Content lives in data files

Words and lists go in `data/<page>.yaml` (see `wardrive.yaml`, `quickstart.yaml`,
`faq.yaml`, `partners.yaml`), not in templates, so non-coders can edit them on GitHub.

## 6. Interactive bits

- Small, self-contained `<script>` blocks inside a `{ }` block; no frameworks.
- Anything remembered (checklists) uses `localStorage` in `try/catch` and works without it.
- Buttons are real `<button>`s, at least 44px tall on touch, with visible hover/focus.
- Text from data is escaped before it goes into HTML.

## 7. Before you open a PR

- Check desktop (~1400px) and phone (390px) widths: nothing wider than the screen,
  nothing cut off.
- Check every link and button goes somewhere real.
- Someone who didn't write it reads it once for accuracy.

## 8. SEO (every page)

- **Title**: set `seoTitle:` in front matter, under ~62 characters, naming MeshCore and
  Ohio / Kentucky / Indiana (or OH, KY & IN), ending in `· OKI Mesh`.
- **Description**: `description:` 140–160 characters, plain words, says what the page is
  and that it's MeshCore across Ohio, Kentucky and Indiana.
- **One `<h1>` per page.** Section headings are `<h2>`.
- **Share image**: falls back to `images/og/og-okimesh.jpg`; landing pages set their own
  `ogImage:` (+ `ogImageAlt:`).
- **Structured data** is automatic (`_partials/schema.html`). Put `schema: "faq"` on a
  page built from `data/faq.yaml`; put `noindex: true` on pages that shouldn't be in search.
