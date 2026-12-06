# Asset Register (temporary launch photography)

All imagery in `src/data/images.ts` is **temporary Unsplash stock**, HTTP-verified AND screenshot-identified 2026-12-05 (see `docs/audit/env-and-image-audit.md` → visual addendum). Alt text describes each photo truthfully; nothing is captioned as an AgroBridge operation. Footer credits Unsplash.

| Key | Photo (subject verified) | Used on | Consent/licence | Replacement |
|---|---|---|---|---|
| hero | Young corn plants in rows | Home hero | Unsplash licence (free) | Own field photo — centre/staff capture |
| farmerTech | Wide crop rows at sunset | Technology page | Unsplash | Real app-in-field screenshot/photo |
| planting | Hand placing seedling in tray | Seeds card/page | Unsplash | Own seedling/centre photo |
| droneSky / droneField | White drone in sky (close-up) | Drone card/page | Unsplash | Own drone operation photo |
| tractor | Tractor ploughing flooded paddy | Machinery card/page | Unsplash | Own machinery service photo |
| cropRows | Green/golden field patches | Fertilizers card, Locations | Unsplash | Own coverage-area photo |
| greenhouse | Young seedling rows | Crop-protection card, inputs banner | Unsplash | Own field photo |
| riceField | Golden wheat ears | Home network section | Unsplash | Own centre/field photo |
| fieldWork | Man planting in a field (daytime, visually verified 2026-12-06) | About banner, expert card | Unsplash | Own farmer/staff photo **with written permission (F-13)** |

Dropped after visual audit (never shipped): leather bag (former hero), oranges, soil-scoop flat-lay, asparagus, flower garden, chef, strawberry pickers. Replaced 2026-12-06 per owner request: female-worker photo (`photo-1589923188900`) → male farmer planting (`photo-1569880153113-76e33fc52d5f`, screenshot-verified realistic field work).

Rules for replacements (PRD §6.6): record source/date/location/photographer, obtain permission for identifiable people, keep alt text literal, add new ID to the verified set and extend `tests/data-honesty.test.ts` allowlist deliberately. Target ≥70–80% own operational photography post-launch (blueprint §12).

Brand assets: interim SVG logo in code (F-17 official brand pack pending); fonts Inter + Noto Sans Bengali via Google Fonts (licence OFL).
