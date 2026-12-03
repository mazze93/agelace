<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/banner-light.png">
    <img alt="agelace — a workshop for a story world. Local-first, folder-backed, no account. Pages, boards, a living Pattern, and a Forge that casts real fonts." src="./assets/readme/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <strong>Write a world on your own computer.</strong> Histories, people, places, ages — each marked Canon, Proposed, or Question. One folder you can see and back up.
</p>

<p align="center">
  <a href="https://mazzeleczzare.com/agelace/">Landing</a> &nbsp;·&nbsp;
  <a href="https://mazzeleczzare.com/agelace/guide/">Illustrated guide</a> &nbsp;·&nbsp;
  <a href="https://agelace-demo.pages.dev/">Sandbox</a> &nbsp;·&nbsp;
  <a href="https://github.com/mazze93/agelace/releases">Releases</a> &nbsp;·&nbsp;
  <a href="./docs/product/PACKAGING.md">Packaging</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/divider-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/divider-light.svg">
    <img alt="" src="./assets/readme/divider-light.svg" width="100%">
  </picture>
</p>

## Open it

1. Install **Docker Desktop** (free) and start it — wait until it says it's running. (Podman Desktop works too.)
2. Download the zip from the [releases page](https://github.com/mazze93/agelace/releases) (newest at the top) and unzip it. Nothing to build: it fetches a ready, signed image.
3. Double-click **`start-agelace.cmd`** on Windows, or **`start-agelace.command`** on a Mac.
4. Your browser opens at <http://localhost:8080>.

`READ-ME-FIRST.txt` in the zip walks through it. The same launchers work in a clone of this repository — there they build from source, so the first start takes a few minutes.

To close it, double-click **`stop-agelace.cmd`** (or **`stop-agelace.command`**).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/divider-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/divider-light.svg">
    <img alt="" src="./assets/readme/divider-light.svg" width="100%">
  </picture>
</p>

## The workshop

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/tags-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/tags-light.png">
    <img alt="Three marks every story element can wear: Canon (settled), Proposed (in play), Question (open)." src="./assets/readme/tags-light.png" width="70%">
  </picture>
</p>

| Surface | What it is |
| --- | --- |
| **Pages** | Name something in the box at the top left and choose what it is (an age, a person, a place…). Type `[[` inside a page to link another one. |
| **Boards** | Choose "A Board" in the same box. Lay entries, notes, maps, timelines, sketches and seals on an endless table; tie threads, or draw with a pen. |
| **The Pattern** | Everything at once, as a web. Each seal is a page; lines show which pages name each other and which sit together on a board. |
| **The Forge** | Type case, pairing, and Scriptorium — draw a typeface with a nib and cast a real `.otf` into your `fonts` folder. |

**Undo** is Ctrl-Z (⌘Z on a Mac), everywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/divider-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/divider-light.svg">
    <img alt="" src="./assets/readme/divider-light.svg" width="100%">
  </picture>
</p>

## Press

Real surfaces from a running build — same lamp-and-archive design the app wears.

<table>
  <tr>
    <td width="50%">
      <p align="center">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/shots/entry-night.webp">
          <img alt="An entry page set like a book leaf — title, status marks, and body prose." src="./assets/readme/shots/entry.webp" width="100%">
        </picture>
      </p>
      <p align="center"><sub>Entry · a page of the world</sub></p>
    </td>
    <td width="50%">
      <p align="center">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/shots/board-night.webp">
          <img alt="A board: cards, threads, and seals laid on an endless table." src="./assets/readme/shots/board.webp" width="100%">
        </picture>
      </p>
      <p align="center"><sub>Board · plot on a table</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <p align="center">
        <img alt="The Pattern — every page as a seal in a living web of names and boards." src="./assets/readme/shots/pattern.webp" width="100%">
      </p>
      <p align="center"><sub>Pattern · what names what</sub></p>
    </td>
    <td width="50%">
      <p align="center">
        <img alt="The Forge type case — every face shown in itself." src="./assets/readme/shots/forge-case.webp" width="100%">
      </p>
      <p align="center"><sub>Forge · type case</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <p align="center">
        <img alt="The Scriptorium desk — draw glyphs with a nib and cast them to a real font." src="./assets/readme/shots/forge-desk.webp" width="100%">
      </p>
      <p align="center"><sub>Forge · Scriptorium</sub></p>
    </td>
    <td width="50%">
      <p align="center">
        <img alt="Home of a world — the workshop opening leaf." src="./assets/readme/shots/home.webp" width="100%">
      </p>
      <p align="center"><sub>Home · the workshop leaf</sub></p>
    </td>
  </tr>
</table>

<p align="center">
  <img alt="An entry open on a phone — the same leaf, small." src="./assets/readme/shots/phone-entry.webp" width="42%">
</p>
<p align="center"><sub>Also on a tablet over LAN (`--share`) — only on a network you trust.</sub></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/divider-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/divider-light.svg">
    <img alt="" src="./assets/readme/divider-light.svg" width="100%">
  </picture>
</p>

## Your world

Everything you write is in the **`world`** folder next to these files:

| Path | Holds |
| --- | --- |
| `entries/` | every page, one file each |
| `canvases/` | every board (`.yjs`, plus a `.canvas` copy Obsidian can open) |
| `assets/` | maps and pictures dropped onto boards |
| `fonts/` | drop `.ttf` / `.otf` / `.woff` / `.woff2` — they appear in the typeface menu |
| `forge/` | typefaces you've drawn (casting writes the finished font into `fonts/`) |
| `.trash/` | torn-out pages wait here — nothing is ever destroyed |

Back up the `world` folder and you have backed up everything.

World **templates** — drop-in skins, type hands, starter boards, and IP lines — are how the product expands without turning the core into a subscription. See [`docs/product/PACKAGING.md`](./docs/product/PACKAGING.md).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/divider-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/divider-light.svg">
    <img alt="" src="./assets/readme/divider-light.svg" width="100%">
  </picture>
</p>

## Develop

All Node runs in the dev container (OrbStack / Docker), never on the host:

```bash
scripts/dev.sh up                 # Vite :5173 + API :8080
scripts/dev.sh npm test
scripts/dev.sh npm run typecheck
scripts/browser-check.sh          # Playwright suites against a throwaway world
```

Release zip: `scripts/release-bundle.sh <ver>` (needs `docs/release/notes-<ver>.md`). Full rules live in [`CLAUDE.md`](./CLAUDE.md).

To re-render the README plates (banner + status tags) after a palette change:

```bash
# needs Playwright (uses its bundled Chromium; optional CHROME_PATH / PLATEKIT_CHROMIUM)
npm install playwright   # or reuse an existing install
node docs/readme/render.mjs
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/divider-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/divider-light.svg">
    <img alt="" src="./assets/readme/divider-light.svg" width="100%">
  </picture>
</p>

## Status

Phases 1–5 shipped (container, folder-backed API, design system, editor, boards, Pattern, Forge). Built in public as a gift that became a beta — every claim on the [landing](https://mazzeleczzare.com/agelace/) cites the commit that made it true.

Windows launch path is **verified Canon** (real Desktop run). Mac launchers ship; treat unverified OS notes as Proposed until marked otherwise.
