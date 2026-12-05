# Environment & Image Audit — 2026-12-05

## Machine / tooling (observed)

| Item | Observed | Decision |
|---|---|---|
| OS / shell | Windows, PowerShell | Paths quoted everywhere |
| `C:\Users\DST` | Not a git repo; shared home dir | New isolated folder `projects\agrobridge-website`; nothing in home root touched |
| Existing AgroBridge app | `projects\Agro bridge app` (React/Vite + Express/Prisma, Node 22 pin, ports 5173/4000, has `.env`) | Read-only reference for facts/stack only. Never modified; its `.env` never read; no secrets copied |
| git | 2.55.0.windows | Repo-local identity: `tanviruchahs2580 <tanviruchahs2580@users.noreply.github.com>` (GitHub profile exposes no public email) |
| Node / npm | v24.19.0 / 11.17.0 | New repo pins Node 22 (`.nvmrc`, `engines`) to match AgroBridge family + Vercel defaults; local verification runs on v24 and receipts must disclose this (per existing app AGENTS.md rule) |
| pnpm | Not installed | Use npm (matches existing AgroBridge app) |
| GitHub CLI | gh 2.98.0, logged in `tanviruchahs2580`, scopes gist/read:org/repo/workflow | Can create + push repo. Repo name `agrobridge-website` verified free (GraphQL "repository not found") |
| Registry versions | next 16.5.0 · react 19.3.1 · tailwindcss 4.3.5 · vitest 5.1.2 | Build to these APIs; verified via Context7 (`/vercel/next.js`, `/tailwindlabs/tailwindcss.com`) |
| Disk C: free | ~15.7 GB | Sufficient for one Next.js install; no other installs |

## Isolation guarantees

- Dedicated folder + dedicated git repo; ports: site 3000 only (existing app 5173/4000 untouched, never run concurrently).
- No `.env` values read or copied from any existing project. `.env.example` lists names only.
- No global git config changes; identity is repo-local.

## Image audit (HEAD-verified 2026-12-05, `images.unsplash.com`)

Verified HTTP 200 (eligible):
`photo-1625246333195-78d9c38ad449`, `photo-1560493676-04071c5f467b`,
`photo-1586771107445-d3ca888129ff`, `photo-1416879595882-3373a0480b5b`,
`photo-1508614589041-895b88991e3e`, `photo-1473188588951-666fce8e7c68`,
`photo-1499529112087-3cb3b73cec95`, `photo-1592982537447-7440770cbfc9`,
`photo-1536657464919-892534f60d6e`, `photo-1589923188900-85dae523342b`

Rejected (404, excluded): `photo-1500937386664-56d9f1d7e39e`, `photo-1625246333528-7978c8bbb1e2`

Temporary photography only — replace with AgroBridge's own field photography after launch (blueprint §12 target 70–80% own imagery). Unsplash credit in footer.
