# Asset manifest — The World in One Day, Friday 4 December 2026 — v2 ("Fervent Nucleus" v2)

## Entry
- `entry.png` — 1024×1024 PNG-24, 562.371 bytes,
  sha256 53ffa2c75bcc9bec21293b5d8f2e8d30a94aea97a5f6c93e4236dd487e72341b.
  Render 2x byte-identik (lihat BUILD-REPORT.md).

## Page source
- `design/composition.html` — page source (offline, Georgia/Arial only,
  no CDN, no webfont). Zona terukur (render): masthead 40 · dateline 65 ·
  IN NUMBERS 56 · heroes 190 · small grid 325 · ALSO head 16 + ALSO 143 ·
  timeline 18 · bottom (map + DATE CHECK) 117 · footer 26 (sisa = gap/margin
  antar zona; total halaman tetap 1024).

## Scenes (13 — 9 pakai ulang v1, 2 baru, 1 chart code-drawn, 1 pakai ulang hero v1)
Adegan baru JPEG q82 (tugas: q82 minimum). Adegan v1 yang dipakai ulang tetap
q78 seperti v1. Raw generations kept in `design/scenes/raw/` (WebP + JSON
metadata tool). Adegan v1 yang KELUAR (small-kyiv, small-whale,
small-rekodiq + raw-nya) DIHAPUS dari folder v2.

| File | Card | Display | Size |
|---|---|---|---|
| `design/scenes/hero-kyiv-mourning.jpg` | 1 KYIV MOURNS 14 (BARU) | 984×288 | 21.644 B |
| `design/scenes/hero-hormuz.jpg` | 2 F-16 DOWN OVER HORMUZ (v1) | 984×288 | 25.284 B |
| `design/scenes/hero-papua.jpg` | 3 PAPUA TOLL RISES TO 62 (v1) | 984×288 | 25.775 B |
| `design/scenes/hero-kim-train.jpg` | 4 KIM RETURNS HOME (pakai ulang hero v1) | 984×288 | 24.942 B |
| `design/scenes/small-sarov.jpg` | 5 SAROV BLAST KILLS 5 (v1) | 588×210 | 20.639 B |
| `design/svg/chart-kospi.svg` | 6 AI ROUT: KOSPI −5.0% (BARU, code-drawn) | 588×186 | 834 B |
| `design/scenes/small-italy-strike.jpg` | 7 ITALY STRIKES 24 HOURS (BARU) | 588×210 | 21.908 B |
| `design/scenes/small-congo.jpg` | 8 CONGO FIGHTING RAGES ON (v1) | 588×210 | 13.087 B |
| `design/scenes/small-gaza.jpg` | 9 GAZA FORCE IN 30–60 DAYS (v1) | 588×210 | 16.232 B |
| `design/scenes/small-beirut.jpg` | 10 LEBANON 'DAY OF RAGE' (v1) | 588×210 | 33.213 B |
| `design/scenes/small-gonzalez.jpg` | 11 GONZÁLEZ COMES HOME (v1) | 588×210 | 22.075 B |
| `design/scenes/small-havana.jpg` | 12 LEAFLETS OVER HAVANA (v1) | 588×210 | 13.823 B |
| `design/scenes/small-sydney.jpg` | 13 SYDNEY HITS 41.7°C (v1, chip/teks 41,7°C) | 588×210 | 20.936 B |

Catatan adegan baru:
- Hero Kyiv: generasi pertama 2240×1120 (2:1) tidak dipakai — diganti
  generasi kedua 2912×832 (3,5:1, "wide") yang komposisinya muat strip hero
  (bendera half-mast + lilin di tepi bawah). File 2:1 + JSON-nya dihapus.
- Italy: raw 2352×1008 di-crop tengah ke 2,8:1 lalu scale 588×210 (q82).
- Chart KOSPI: SVG code-drawn, tanpa teks di dalam (garis merah jatuh dari
  puncak ke penutupan + area fill + 2 dot); angka ada di chip/headline/summary.

## Map
- `design/svg/world-map-20261204.svg` — viewBox 0 54 720 246 (crop v1
  DIPERTAHANKAN), kontinen + graticule v1 tidak diubah, 13 pin (r=13,
  stroke putih 2,5 px, angka 15 px / 13 px dua digit, pola v1).
- Pin dari lon/lat spec (x=(lon+180)×2, y=(90−lat)×2,267):
  1 Kyiv (421,0; 89,6) · 2 Hormuz (473,0; 143,7) · 3 Wamena (637,9; 213,3) ·
  4 Pyongyang raw (611,5; 115,5) → pin (592; 108) · 5 Sarov (446,6; 79,5) ·
  6 Seoul raw (614,0; 118,9) → pin (634; 130) · 7 Rome (385,0; 109,0) ·
  8 Luvungi (418,0; 210,6) · 9 Rafah raw (428,5; 133,1) → pin (412; 148) ·
  10 Beirut raw (431,0; 127,2) → pin (448; 114) · 11 Maiquetía (226,0; 180,0) ·
  12 Havana (195,3; 151,6) · 13 Sydney (662,4; 280,9).
- Nudge (2 klaster tabrakan, pola v1: leader line + dot merah di lokasi asli):
  Pyongyang–Seoul (jarak mentah 4,1 px) dan Rafah–Beirut (6,4 px).
  Jarak pusat pin terkecil setelah nudge: 27,5 px (1–5); semua ≥ 20 px.

## Entrypoint
- `main.ts` — TIDAK DIUBAH di v2 (copy + verify only, grader-safe v1).
  2 run byte-identik ke `out/entry.png` (sha256 sama dengan `entry.png`).
