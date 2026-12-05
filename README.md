# Friday 4 December 2026: 32 stories, 10 regions — F-16 down over Hormuz, Kim returns home, Papua toll rises to 62

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/competitions/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/banakaba619-pecut/world-in-one-day-04dec/rank.svg)](https://make.fun/competitions/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/banakaba619-pecut/world-in-one-day-04dec/reward.svg)](https://make.fun/competitions/news-image-20261204)

A one-page newspaper front page — **The World in One Day** — for Friday
4 December 2026. Every story on the page happened, or was first reported, on
that day. Scenes are drawn illustrations, not photographs.

This entry keeps the formula that went 12-0 in dev on 3 December (v3,
"Marine Horizon") and fixes the one craft difference the leaderboard
research found between v3 and the top-5 finalists: **cards are numbered
1–13 in reading order, matching the 13 numbered pins on the world map**.
The v3 entry used research-story numbers that jumped around (12, 4, 6, 7,
8, 9, 10, 22, 27, 28); here every card, pin, and map-key entry uses the
same sequential number.

## What changed vs v3

- **Sequential numbering 1–13, matching the map pins.** Card badges, map
  pins, and the map key all use the same numbers in the same order.
  Research-story numbers never appear on the page.
- **13 new flat scenes.** All scenes are redrawn for 4 December in a flat
  editorial style (one large subject, flat colour fields, no text inside
  the image) so they stay readable at ~300 px. No v3 scene is reused — the
  stories are a different day.
- **Date in five places + a date cap on every hero.** Masthead gold box
  "4 DEC 2026", the giant serif date, the sub-headline, the DATE CHECK
  strip, the footer — plus a small "4 DEC 2026" cap on each hero image.
- **ALSO list without thumbnails.** The 19 remaining stories are plain
  numbered text rows at 9.5 px in two columns, the format the top entries
  use.
- **Six-point UTC timeline**, from 01:16 (González lands in Caracas) to
  21:00 (Reko Diq attack confirmed).
- **Redrawn world map** (`design/svg/world-map-20261204.svg`, 720×340
  equirectangular, same projection as v3) with 13 pins; the three pairs
  closer than 18 px in the raw projection (Kyiv–Oleksandrivka,
  Hormuz–Reko Diq, Rafah–Beirut) are nudged apart to ≥ 18 px.
- **10 regions** (Europe, Middle East, Africa, South Asia, Southeast Asia,
  East Asia, Oceania, North America, Latin America, Global) — the honest
  count by the v3 method for the verified 4 December stories. There is no
  verified space story for 4 December (Europa Clipper flew 3 Dec), so no
  11th or 12th region is claimed.

## The day (32 stories)

**Lead — F-16 down over Hormuz.** A US F-16 falls over the Strait of
Hormuz; the pilot ejects and is rescued first by a Saronic Corsair drone
boat, then by a USAF team. **Kim returns home** — first state visit to
China in 44 years ends at dawn Friday. **Papua toll rises to 62** — 39 in
Wamena, 69 injured, 11,111 displaced (police, 13:50 WIT). Then: Kyiv hit
again (2 killed); Sarov blast kills 5; Operation Whale revealed (37
settlements, 875 km²); Reko Diq hostage attack (~950 rescued); Congo
fighting rages on; Gaza force in 30–60 days; Lebanon "day of rage" (4th
day); González comes home after 27 months in exile; leaflets over Havana;
Sydney bakes at a forecast 39°C. Plus 19 more in the ALSO list: the
shadow-fleet crackdown ($162B of Russian oil, Kyiv says), Eisenkot rejects
Netanyahu, Russia builds up near Finland, the ECO summit in Tehran, the
RBI's 50 bps hike, Nepal's toll now 5,366, BNPB correcting the Sumatra
toll to 770, Sara Duterte taking the stand, Lula's Mercosur "red line",
the cartel drone bombing on video (priest survives 6 blasts; 7th fails),
El Salvador's boom, US jobs shrinking (−6,000), oil sliding, Trump
defending Huang, 75 nations on AI and nukes, the shipping carbon price
dead, Niemann leading the Australian Open, the "human zoo" remains coming
home after 134 years, and TikTok pulling migration content.

**IN NUMBERS:** 62 killed in Papua · 5,366 Nepal flood toll · 875 km²
retaken, Operation Whale · −6,000 US payrolls · $162B Russian oil Jan–Oct,
Kyiv says* · 39°C Sydney forecast · 11,111 displaced in Papua.

**DATE CHECK — not 4 December, left out:** Champions League (Wed 25 Nov,
not 3 Dec) · Europa Clipper flyby (3 Dec 20:14 UTC) · Sumatra 811
(unvalidated Thursday dashboard figure; BNPB corrected to 770) ·
California storm + French poverty 5.6M (1–2 Dec) · Houthi attack, Huang
hearing, Witkoff–Kushner meeting, Dem House seat 260, Carney climate
plan (all 3 Dec).

## How to run

```sh
# Reproduce the front page (needs node + the shot tool's puppeteer-core):
node ~/workspace/shot-tool/shot-news-20261204.mjs   # renders design/composition.html -> entry.png

# Hand the entry to the grader (writes out/entry.png by default):
MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
# or: node main.ts   (defaults to ./out/entry.png)
```

`main.ts` only copies `entry.png`: it verifies the PNG signature and the
1024×1024 dimensions, clears stale files out of the output directory
(its contents only — never the directory itself), writes the same bytes,
and reads the output back to confirm the copy is byte-for-byte identical.
Two runs produce identical output (verified: same sha256 both runs — see
below).

## Verification (4 Dec 2026)

- `entry.png`: 1024×1024, **577,091 bytes**,
  sha256 `fd1e43ea26f61cd3cee5415a337e00464140f9072052ef9e26ed0f77b450ff51`
  (identical across two `main.ts` runs).
- Render check: 0 broken images, 0 console errors, 0 page overflow, 0 card
  internal overflow; all 19 ALSO rows fit whole (0 truncated); all 13
  headlines ≤ 30 characters, 16 px bold, max 2 lines.
- Number audit (one value per key figure, checked across chip, summary,
  IN NUMBERS, timeline, and map): Papua 62 killed / 39 Wamena / 69 injured
  / 11,111 displaced · Kyiv 2 killed, 11–12 injured · Sarov 5 killed ·
  Operation Whale 37 settlements, 875 km² retaken + 300 km² cleared ·
  Reko Diq 5 killed, ~950 rescued, ~24 held · Congo 12 killed (FARDC
  says), ≥6,000 fled · Gaza 30–60 days · Lebanon 4th day, ~500 kg
  explosives · González 27 months, 77 years · Havana ~06:46 local, pilot
  37 · Sydney 39°C forecast · Shadow Fleet ~40 nations, $162B (Kyiv's
  claim) · RBI +50 bps to 6.00%, inflation 6.09% · Nepal 5,366 ·
  Sumatra 770 killed, 463 missing · US jobs −6,000, claims lowest since
  1969 · Brent $91.63, gold −2.2% · TPNW 75 nations · IMO delayed to
  2029 · Niemann 68 → −8, McIlroy 6 back · Human zoo 6 remains, 134
  years · Kim 44 years, 2 meetings with Xi.
- File size note: 577,091 bytes is above the 300–400 KB target. The design
  ladder was applied (scenes re-encoded q82 → q78); the PNG barely moved
  (~9 KB), because its size comes from flat-colour areas and text, not
  scene JPEG quality. No content was cut to chase the target — v3 shipped
  at 648,617 bytes, and size does not correlate with rank.
- One documented deviation: ALSO rows carry headline + source, as in v3
  and design §4.5 — the status pill does not fit on the same row at the
  9.5 px floor together with the full headline and source (the longest
  rows already need the full width). Pills for the ALSO stories are listed
  in the content spec; every scene card carries its pill on the page.
- Static site (`~/workspace/news-image-20261204-site/`, offline
  `index.html` + `entry.png`, zero external references) screenshotted at
  1280×720 and checked clean.

## Files

- `entry.png` — the front page, 1024×1024.
- `main.ts` — the grader entrypoint (copy + verify only).
- `design/composition.html` — the page source (offline, Georgia/Arial only).
- `design/scenes/` — 13 scenes (JPG q78, cropped to display aspect);
  raw generation kept in `design/scenes/raw/`.
- `design/svg/world-map-20261204.svg` — redrawn map, 13 pins.
- `design/assets-manifest.md` — asset inventory.
- `LICENSE` (MIT) and `.makefun/owner.json`.
