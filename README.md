# OKI Mesh website

Source for **[okimesh.org](https://okimesh.org)**, the public site for OKI Mesh, a
volunteer-run MeshCore LoRa mesh network covering Ohio, Kentucky and Indiana (910.525 MHz).

The site is built with [Hugo](https://gohugo.io) and a custom theme, `okimesh-radio`,
styled with Tailwind CSS. It's hosted on Cloudflare.

> Technical docs and how-tos live on the wiki at **[docs.okimesh.org](https://docs.okimesh.org)**,
> not here. This repo is for the public website only.

## Pages

| URL | Content file | Layout | Text lives in |
|---|---|---|---|
| `/` | `content/_index.md` | `home.html` | `hugo.yaml → params.home`, `content/_index.md` |
| `/getting-started/` | `content/getting-started.md` | `single.html` + `{{< quickstart >}}` | `data/quickstart.yaml` |
| `/coverage/` | `content/coverage.md` | `coverage.html` | `data/coverage.yaml` |
| `/map-the-mesh/` | `content/map-the-mesh.md` | `wardrive.html` | `data/wardrive.yaml` |
| `/map-the-mesh/flyer/` | `content/map-the-mesh-flyer.md` | `flyer.html` | `data/wardrive.yaml` |
| `/networkview/` | `content/networkview.md` | `networkview.html` | `data/networkview.yaml` |
| `/partners/` | `content/partners.md` | `single.html` + `{{< partners >}}` | `data/partners.yaml` |
| `/faq/` | `content/faq.md` | `single.html` + `{{< faq >}}` | `data/faq.yaml` |

Layouts are in `themes/okimesh-radio/layouts/`.

## Editing content (no coding needed)

Most words on the site live in **YAML files in `data/`**, not in the templates. You can
edit them right on GitHub:

1. Open the file in `data/` (see the table above), click the pencil icon, and make your change.
2. Keep the indentation exactly as it is. YAML breaks if spaces are off.
3. Commit to a new branch and open a pull request.

Each data file has comments at the top explaining its fields. Some quick notes:

- **FAQ** (`data/faq.yaml`): every question needs a unique `id`, which is used for its
  shareable `#link`. Answers (`a`) are Markdown. Add `top: true` to show a question in the
  "Most asked" strip.
- **Partners** (`data/partners.yaml`): put logos in `static/images/partners/`. With no
  logo, the site shows a `monogram` badge instead. Use `logo_bg: "light"` for dark-ink logos.
- **Navigation and home page hero**: in `hugo.yaml` under `menus.main` and `params.home`.

## Running it locally

### Option 1: Dev container (easiest)

Open the repo in VS Code or GitHub Codespaces and choose **Reopen in Container**. The
container comes with Hugo and runs `npm install` for you. Then:

```bash
hugo server
```

Open <http://localhost:1313>. Pages reload as you save.

### Option 2: On your own machine

You need:

- **Hugo extended**, v0.146 or newer. Production builds use **0.164.0**, so match that if you can.
- **Node.js and npm**. The theme compiles its CSS with Tailwind through Hugo's
  `css.TailwindCSS`, which needs the Tailwind CLI from `node_modules`.

```bash
git clone https://github.com/OKI-Mesh/oki-mesh-website.git
cd oki-mesh-website
npm install
hugo server
```

To make a production build the same way the host does (minified, output in `public/`):

```bash
hugo build --gc --minify
```

## How it's built and deployed

`build.sh` is the build script Cloudflare runs. It:

1. Installs pinned versions of Dart Sass, Hugo (0.164.0) and Node.js (24.18.0).
2. Fetches full Git history and runs `npm ci`.
3. Runs `hugo build --gc --minify` and writes the site to `public/`.

To change a tool version, edit the variables at the top of `build.sh`.

## Live data

The site pulls live data from CoreScope at **map.okimesh.org** (`params.api_server` in
`hugo.yaml`):

- The network graph on the home page and on `/networkview/` (`_partials/netgraph.html`
  and `assets/js/network.js`) loads `/api/analytics/neighbor-graph` and `/api/stats`
  in the browser and draws them with D3.
- If the browser can't reach the live API, the graph falls back to a snapshot.
  Production builds save a fresh one from `params.networkApi`. If that fetch fails
  (or in local dev), the committed copy at `static/network.json` is used instead.
  Refresh it by saving a new copy of the neighbor-graph endpoint's response over the file.

Links to the maps are in `hugo.yaml → params.maps` (CoreScope and MeshMapper).

## Project layout

```
.
├── assets/            # Processed by Hugo: logo, favicons, network.js
├── content/           # One Markdown file per page (front matter + shortcodes)
├── data/              # Page text and lists (YAML): edit these first
├── static/            # Copied as-is: images, video, favicon.ico, network.json
│   └── images/<page>/ # Images grouped by page
├── themes/okimesh-radio/
│   ├── assets/css/main.css   # Tailwind entry point and theme color tokens
│   └── layouts/              # Page layouts, partials and shortcodes
├── hugo.yaml          # Site config: menus, home hero, links, API server
├── build.sh           # Production build script (Cloudflare)
├── DESIGN.md          # Design standard: read before building a page
└── package.json       # Tailwind dependencies
```

### Shortcodes

These are available in any `content/*.md` file: `band`, `block`, `card`, `cards`, `cta`,
`faq`, `faqteaser`, `feature`, `map`, `partners`, `quickstart`. Look at
`content/_index.md` for examples.

### Color themes

The site has three color themes: **meshcore** (the default), **blue** and **green**.
Visitors pick one with the theme toggle, and the choice is saved in their browser. The
colors are CSS variables at the top of `themes/okimesh-radio/assets/css/main.css`.
Use those tokens (`bg`, `surface`, `signal`, `amber`, …) rather than hard-coded colors.

## Contributing

1. Read **[DESIGN.md](DESIGN.md)**. `/map-the-mesh/` is the bar every page should meet.
2. Make a branch, make your change, and check it with `hugo server`.
3. Before you open a pull request:
   - Check the page at desktop width (~1400px) and phone width (390px).
   - Click every link and button you added.
   - Use real screenshots and real facts only. No stock photos or made-up numbers.
   - Images go in `static/images/<page>/` as WebP, ideally under ~200 KB. Crop off any
     home locations or names that aren't yours to share.
4. Open the PR and ask someone else to read it once for accuracy.

Questions? Ask in the OKI Mesh **[Discord](https://discord.okimesh.org)**.

## License

[MIT](LICENSE) © 2026 OKI Mesh
