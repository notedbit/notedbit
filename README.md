# notedbit — portfolio & project archive

Static bilingual technical portfolio by **Loran Mustafa**.

- **Website:** https://notedbit.com
- **LinkedIn:** https://www.linkedin.com/in/loran-mustafa
- **GitHub profile:** https://github.com/notedbit

## Design and content

The homepage introduces Loran's work in software development and systems and links to examples employers can inspect. The archive retains all 11 entries, from live software to historical coursework. [Project inventory](docs/PROJECT_INVENTORY.md) and [source audit](docs/PROJECT_SOURCE_AUDIT.md) record the scope and provenance of each item.

## Architecture

- **HTML, CSS and JavaScript.** Each case study is a separate document. Shared styles cover navigation, layout and focus. The archive uses native links and disclosure elements alongside client-side search and filters.
- **German and English.** English is present in the HTML. `language.js` applies German text and accessibility labels and stores the selected language in browser local storage.
- **Browser demos.** The Dungeon Crawler loads sprites over HTTP and renders the game in a Canvas. The archive defers loading the embedded game until requested. The coursework and archived simulation demos are separate pages.
- **GitHub Pages.** The root of `main` is served at `notedbit.com`. `404.html` provides a bilingual fallback. The website has no build step or backend.

## Folder layout

```text
CNAME                                  Custom domain: notedbit.com — do not delete
index.html                             Main portfolio
404.html                               Bilingual GitHub Pages fallback
projects/index.html                    Complete public project archive
projects/*.html                        Topic-specific technical case studies
archive.js                             Archive search and filters
language.js                            DE/EN translation logic
style.css, portfolio.css, script.js    Shared styles and core navigation
assets/                                 Genuine visuals and prototype video
  trending-trove-prototype.mp4         Earlier video output, not a final release
  trending-trove-poster.jpg            Frame from that output
  notedbit-site-preview.png            Screenshot of this website
  dungeoncrawler-preview.png           Original graphics
  memesmoke-*.jpg                      Original historical screenshots
  og-preview.png/svg, favicon.svg      Site assets
games/dungeoncrawler/                  Browser adaptation (game.js, game.css, sprites)
demos/                                 Coursework and archived simulation demos
docs/qa-check.cjs                      Playwright regression suite
docs/PROJECT_INVENTORY.md              Full status inventory, including ideas
docs/PROJECT_SOURCE_AUDIT.md           Provenance, dates, verified/unverified scopes
docs/PUBLICATION_REVIEW.md             Privacy/copyright/deployment review
```

## Run locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Serve the repository over HTTP so asset fetches and relative navigation work.

## Run browser QA

Use Node.js 22 or newer and Python 3. In the notedbit Cloud environment, run the preinstalled suite from the repository root:

```bash
NODE_PATH=/workspace/notedbit-qa/node_modules node docs/qa-check.cjs .
```

For a fresh local install, follow the [QA setup instructions](docs/PORTFOLIO_REVIEW_2026-11-20.md#testlauf-wiederholen). QA starts its own HTTP server. Set `QA_PORT` if its default port is busy and `QA_SCREEN_DIR` to capture screenshots. For GitHub Pages-specific behavior, verify a nested missing URL on the deployed site. The Python server uses its own default 404 response.

### Demo-specific regression

With the site server running, execute the deterministic Chromium checks for the Dungeon Crawler, the archived simulation and the coursework demos:

```bash
NODE_PATH=/workspace/notedbit-qa/node_modules node docs/qa-v4-demos.cjs http://127.0.0.1:8000
```

See the [Dungeon Crawler documentation](games/dungeoncrawler/README.md) for the controls, game loop and recovery behavior.

## Attribution and disclosure

- The original **C++ Dungeon Crawler (2022/23)** was developed independently as university coursework. The **JavaScript browser adaptation** is later work.
- The **2024 C++ library-management source** is archived, but its command dispatch was incomplete; original individual code authorship is not fully verified. A separate 2026 reconstructed CLI exists in the **review-only delivery package**, not in the public website repository.
- The **product video** is an earlier prototype. A later automated Linux run tested a *different* output. Do not conflate them.
- Python simulation and horror-video application source archives are known from the user's Library, but the raw bytes were unavailable for reinspection in this session. Their case studies do not claim a new successful execution.
- The Python simulation remains an incomplete prototype with known physics and collision issues. The separate browser adaptation is archived and omitted from the portfolio demo links.

## Deploy carefully

The required root `CNAME` contains exactly `notedbit.com`. Do not delete or replace this file with a blank value. Prepare changes on a separate branch and review them in a pull request. The published Pages deployment follows `main`.

Check the [publication checklist](docs/PUBLICATION_REVIEW.md) for rights, accessibility and remaining legal information.
