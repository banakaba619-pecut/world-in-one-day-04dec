# Asset manifest — The World in One Day, Friday 4 December 2026

## Entry
- `entry.png` — 1024×1024 PNG-24, 577,091 bytes,
  sha256 fd1e43ea26f61cd3cee5415a337e00464140f9072052ef9e26ed0f77b450ff51.

## Page source
- `design/composition.html` — page source (offline, Georgia/Arial only,
  no CDN, no webfont). Grid: masthead 40 · dateline 65 · IN NUMBERS 56 ·
  heroes 191 · small grid 330 · ALSO 143 + head 16 · timeline 18 ·
  bottom (map + DATE CHECK) 129 · footer 26 = 1024.

## Scenes (13, all new for 4 Dec, flat editorial, no text in-image)
Generated as 2736×912, centre-cropped to display aspect, JPEG q78.
Raw generations kept in `design/scenes/raw/` (WebP).

| File | Card | Display | Size |
|---|---|---|---|
| `design/scenes/hero-hormuz.jpg` | 1 F-16 DOWN OVER HORMUZ | 984×288 | 25,284 B |
| `design/scenes/hero-kim-train.jpg` | 2 KIM RETURNS HOME | 984×288 | 24,942 B |
| `design/scenes/hero-papua.jpg` | 3 PAPUA TOLL RISES TO 62 | 984×288 | 25,775 B |
| `design/scenes/small-kyiv.jpg` | 4 KYIV HIT AGAIN | 588×210 | 15,222 B |
| `design/scenes/small-sarov.jpg` | 5 SAROV BLAST KILLS 5 | 588×210 | 20,639 B |
| `design/scenes/small-whale.jpg` | 6 OPERATION WHALE REVEALED | 588×210 | 16,324 B |
| `design/scenes/small-rekodiq.jpg` | 7 REKO DIQ HOSTAGE ATTACK | 588×210 | 20,520 B |
| `design/scenes/small-congo.jpg` | 8 CONGO FIGHTING RAGES ON | 588×210 | 13,087 B |
| `design/scenes/small-gaza.jpg` | 9 GAZA FORCE IN 30–60 DAYS | 588×210 | 16,232 B |
| `design/scenes/small-beirut.jpg` | 10 LEBANON 'DAY OF RAGE' | 588×210 | 33,213 B |
| `design/scenes/small-gonzalez.jpg` | 11 GONZÁLEZ COMES HOME | 588×210 | 22,075 B |
| `design/scenes/small-havana.jpg` | 12 LEAFLETS OVER HAVANA | 588×210 | 13,823 B |
| `design/scenes/small-sydney.jpg` | 13 SYDNEY BAKES AT 39°C | 588×210 | 20,936 B |

## Map
- `design/svg/world-map-20261204.svg` — viewBox 0 0 720 340, continents
  and graticule per v3 §5.2, 13 pins (r=11, white 2 px stroke, 12 px
  numbers, 10 px for two-digit pins). Nudged pairs (raw distance < 18 px):
  4 Kyiv (421.0,89.6) → (417,86); 6 Oleksandrivka (433.8,94.8) → (438,99);
  7 Reko Diq (484.2,138.1) → (493,149); 9 Rafah (428.5,133.1) → (424,140);
  10 Beirut (431.0,127.2) → (436,122). All pairwise pin distances ≥ 18 px
  after nudging (verified by script).

## Entrypoint
- `main.ts` — copy + verify only; deterministic (two runs, same sha256).
