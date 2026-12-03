# Packaging agelace

How the product is sold without breaking the promise that a world lives in a
folder on the user's machine.

## Verdict

| Layer | Model | Why |
| --- | --- | --- |
| **Core app** | Free forever, or a single one-time "workshop" fee at most | Local-first + no account. A subscription for the container itself fights the archive promise. |
| **World templates** | Paid drop-in packs (the primary SKU) | Transforms UI tone, type hand, starter boards, seals, and optional niche engines — without cloud lock-in. |
| **Custom feature packs** | Higher-ticket templates or commissioned modules | Same shape as fonts/Scriptorium niches: a pack that adds a real surface, not a skin alone. |
| **IP lines** | Licensed template families | Own fiction / tradition lines as named shelves in the store. |

The core stays downloadable (release zip + GHCR image). Money attaches to
**worlds you drop in**, not to keeping the lights on for a login.

## What a world template is

A template is a versioned archive that merges into (or replaces) a `world/`
tree. Minimum contract:

```text
world-template/
  manifest.json          # id, title, version, license, requires agelace ≥ x
  world.json             # title, epigraph, typeset (the world's hand)
  entries/               # optional starter pages
  canvases/              # optional boards
  assets/                # maps, plates, seals
  fonts/                 # OFL or licensed faces shipped with the pack
  forge/                 # optional drawn hands
  theme/                 # optional token overrides (paper/ink/rubric/verdigris)
  README.md              # human install notes
```

Install story the user feels:

1. Quit agelace (or work in a fresh folder).
2. Unzip the pack beside `start-agelace.*`, or into an empty `world/`.
3. Start agelace — the leaf, type, and boards are the pack's.

No account. No phone-home. Entitlement is the zip (and, if we add it later, a
signed `manifest.json` the app can show in a Colophon / "Installed packs" list).

### Theme packs vs story packs

- **Theme / atelier packs** — tokens + fonts + empty boards. Transform the
  workshop's front end without dictating lore.
- **Story packs** — entries + boards + Pattern already threaded; may include a
  theme. These are the IP shelves.
- **Engine packs** — niche full features (custom board kinds, ritual clocks,
  almanac calendars, font ateliers beyond the stock Forge). Same distribution
  channel; higher price; must ship real tested surface, not a façade.

## Free core, paid worlds — product rules

1. **The empty workshop is complete.** Someone who never buys a pack can write
   a full world, cast fonts, and back up `world/`.
2. **Packs never phone home.** Activation is file presence. If we ever add a
   receipt file, it is optional cosmetics (Colophon badge), not a gate.
3. **One-time core fee (optional).** If cashflow needs a floor, sell "agelace
   Workshop" once — still no subscription, still no account. Prefer keeping
   core free while packs fund the line.
4. **Updates.** Core follows GitHub Releases. Packs are versioned; a pack may
   declare `requires`. Do not auto-overwrite user entries on pack update —
   ship a `fresh/` tree or a merge guide.
5. **Licensing.** Core license stays as published in the repo. Pack content
   carries its own license in `manifest.json` (often all-rights or a narrow
   personal-use grant for IP lines). Copyright ≠ patents — see the site's
   `PATENTS.md` posture on mazzeleczzare.com.

## IP shelves (planned families)

These are product lines, not shipped SKUs yet. Each becomes one or more
templates when the lore and theme are ready.

| Shelf | Tone | What the pack transforms |
| --- | --- | --- |
| **Go South for Cunning** | Southern cunning field almanac | Almanac calendar boards, vernacular type hand, flora/craft seals, seasonal Pattern presets |
| **Engines of Heaven / Merchants of War / Theatre of Lights** | Linked epic / mercantile / stage cosmologies | Pre-threaded entry graphs, theatre boards, faction seals, display faces matched to each book |
| **Perdurabo line** | Deep occult & mysticism (Thelemic / Silver Star / Golden Dawn / Wiccan / neo-pagan research aesthetic — as already visible at perdurabo.mazzeleczzare.com) | Ritual board kinds, grade/mark taxonomies mapped onto Canon·Proposed·Question, dedicated sigil sets, candle-lamp theme tokens |

Shared rule for every IP shelf: **the user's own writing stays theirs.** A pack
seeds; it does not claim derivative worlds. Commissioned private packs are the
same format with a private download.

## Commerce surface

Near-term (no new runtime in the app):

- List packs on **store.mazzeleczzare.com** (and/or Stripe/Gumroad).
- Delivery = zip download + checksum on the receipt page.
- Landing folio (`mazzeleczzare.com/agelace/`) links "World templates" when the
  first pack is live.

Later, if we want in-app browsing of the catalogue, keep it read-only: open the
store in the browser; install remains "drop files into `world/`."

### When a database is warranted

agelace **itself** does not get a hosted database — that would contradict
folder-backed worlds.

A **Cursor-published storefront app** (catalogue, library of purchases,
redownload) *does* need durable shared state. Only then declare Postgres via
the apps-database path (`cursor-app.json` / `migrations/`), with rows keyed by
viewer identity from `cursor/identity` — not a custom auth stack. Until that
storefront exists, do **not** add `DATABASE_URL` machinery to this repo.

| Surface | Database? |
| --- | --- |
| agelace container / local workshop | No |
| Static landing + guide on the blog | No |
| Zip sales via external checkout | No (vendor holds receipts) |
| Cursor app: "my templates" library | Yes — Postgres when that app is built |

## Engineering checklist (before first paid pack)

- [ ] `manifest.json` schema + loader that lists installed packs in Colophon
- [ ] Theme token overlay (`theme/tokens.css` or `world.json` typeset + CSS vars)
      without forking the app
- [ ] Pack build script (`scripts/pack-template.sh`) that refuses secrets and
      strips `.trash/`
- [ ] One free sample pack (atelier-only) so the install path is practiced
- [ ] Store listing + license blurb per IP shelf
- [ ] Landing + README "Templates" section with real screenshots of a pack applied

## Out of scope (on purpose)

- Multiplayer cloud sync as a paid tier
- Account-gated features inside the core editor
- Metered AI generation as the primary SKU (optional later tools must not own the archive)

The archive stays a folder. The atelier sells worlds that fold into it.
