# DentalSculptor Web Application

The Next.js authoring studio for **DentalSculptor** — an AI-aided 3D content authoring platform where dental educators reconstruct teeth from reference images, author bounded teaching variants, and export assets for VR and haptic simulators.

- **Live prototype:** <https://dentalsculptor.vercel.app>
- **Root documentation:** [`../README.md`](../README.md)

## Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **3D & XR:** Three.js, React Three Fiber, Drei
- **Data & Auth:** Supabase Auth, PostgreSQL, Prisma 7
- **Asset Storage:** AWS S3-compatible object storage (with Supabase Storage fallback)
- **Compute:** Modal GPU/CPU workers (TRELLIS.2 reconstruction, RC-DGE deterministic editing, Nano3D)
- **Hosting:** Vercel

## Local setup

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL (Supabase recommended)
- AWS S3 or Supabase Storage bucket for 3D assets
- Optional Modal deployment for live 3D generation and editing

### Install & run

```bash
npm install
cp .env.example .env.local
npm run db:push
npm run dev
```

Open <http://localhost:3000>.

For UI-only local work without live database or GPU infrastructure, set `UI_PREVIEW_MODE=true` and `NEXT_PUBLIC_UI_PREVIEW_MODE=true` in `.env.local` and open `/editor/preview-project-1`.

### Database

```bash
npm run db:push
npm run db:seed
```

Use a Supabase **Transaction Pooler** URL on port `6543` for Vercel serverless deployments, and a direct/session URL on port `5432` for local migrations.

## Verification

```bash
npm run test:case-workflows
npm run test:export-stl
npm run test:viewer
npm run test:storage
npx tsc --noEmit
npm run lint
npm run build
```

## Main routes

| Route | Purpose |
|---|---|
| `/` | Public image-to-3D workbench and project overview |
| `/dashboard` | Authenticated educator dashboard |
| `/editor/[id]` | 3D teaching-case authoring studio (masking, preview, revision review, jaw placement, export) |
| `/projects/[id]/download` | Direct destination-specific model export |
| `/projects/[id]/publish` | Publish workflow to the community gallery |
| `/community` | Published teaching cases with 3D previews and cloning |
| `/research` | Role-gated research telemetry & survey dashboard (`RESEARCHER` / `ADMINISTRATOR`) |
| `/xr/[id]` | Immersive WebXR model preview |

## Deployment

Set the Vercel **Root Directory** to `dentalsculptor-app`. Production builds run:

```bash
prisma generate && next build
```

Configure production environment variables in Vercel (see [`../docs/ENV.md`](../docs/ENV.md)). Modal compute services are deployed independently from [`../dentalsculptor-ml/`](../dentalsculptor-ml/).

## License

See [`../LICENSE`](../LICENSE).
