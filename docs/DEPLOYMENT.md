# DentalSculptor — Deployment Guide

**Updated:** September 2026

---

## Hosting Architecture

DentalSculptor uses **Vercel** for the Next.js web application and API routes, **Supabase** for authentication and PostgreSQL, **AWS S3** for private 3D asset storage, and **Modal** for asynchronous GPU/CPU compute.

```text
GitHub (source) ─▶ Vercel (dentalsculptor-app)
                      ├── Supabase Auth & PostgreSQL (pooler :6543)
                      ├── AWS S3 (private 3D assets & job I/O)
                      ├── Modal (TRELLIS.2 GPU · RC-DGE CPU · Nano3D GPU)
                      └── PostHog (optional analytics)
```

---

## 1. Vercel Deployment

1. Import `joboyebisi/dentalsculptor` in Vercel.
2. Set **Root Directory** to `dentalsculptor-app`.
3. Keep **Framework Preset** as `Next.js` and **Build Command** as `prisma generate && next build`.
4. Configure the environment variables below for Production and Preview.

### Required Environment Variables

See [`docs/ENV.md`](./ENV.md) for the complete reference. Core groups:

| Group | Variables | Notes |
| :--- | :--- | :--- |
| **App & Mode** | `NEXT_PUBLIC_APP_URL`, `UI_PREVIEW_MODE=false`, `NEXT_PUBLIC_UI_PREVIEW_MODE=false`, `RESEARCH_GENERATION_ACCESS_CODE` | Never enable preview mode in production |
| **Supabase Auth & DB** | `DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET` | Use Supabase **Transaction Pooler** (`:6543`) for `DATABASE_URL` on Vercel |
| **Storage (S3)** | `STORAGE_BACKEND=s3`, `AWS_REGION`, `AWS_S3_BUCKET`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Private bucket provisioned via [`infrastructure/aws/dentalsculptor-storage.yaml`](../infrastructure/aws/dentalsculptor-storage.yaml) |
| **Modal Compute** | `ML_MESH_PROVIDER=modal`, `MODAL_ASYNC_S3_ENABLED=true`, `MODAL_GENERATE_URL`, `MODAL_GENERATE_ASYNC_URL`, `MODAL_FINALIZE_ASYNC_URL`, `MODAL_JOB_STATUS_URL`, `MODAL_WARM_GPU_URL`, `MODAL_EDIT_URL`, `MODAL_WEBHOOK_SECRET`, `MODAL_TOKEN_ID`, `MODAL_TOKEN_SECRET` | `MODAL_WEBHOOK_SECRET` must match Modal's `dentalsculptor-webhook` secret |
| **Optional** | `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, `NEXT_PUBLIC_ASSETS_CDN_URL` | Product telemetry / CDN |

### Database Schema Sync

Run migrations or schema pushes from your local machine using the direct/session Postgres connection (`:5432`):

```bash
cd dentalsculptor-app
npx prisma migrate deploy   # or npm run db:push for initial sync
```

---

## 2. Modal Compute Deployment

Always deploy Modal via the versioned scripts in `dentalsculptor-ml/scripts/` rather than invoking `modal deploy` from an arbitrary shell, so GPU sizing, async S3 flags, secrets, and scale-to-zero rules remain consistent:

```powershell
# Default scale-to-zero deployment (recommended)
.\dentalsculptor-ml\scripts\deploy-scale-to-zero.ps1
```

After every deployment, verify the health endpoint returns `"asyncS3Enabled": true`:

```text
GET https://dentalsculptor--generation-health.modal.run
```

For live demo days, you may temporarily enable a warm container pool and scale back down afterward:

```powershell
.\dentalsculptor-ml\scripts\deploy-research-warm-pool.ps1 -Gpu L40S
# After session:
.\dentalsculptor-ml\scripts\deploy-scale-to-zero.ps1
```

---

## 3. Pre-Launch Verification Checklist

- [ ] Vercel Root Directory set to `dentalsculptor-app`
- [ ] `UI_PREVIEW_MODE=false` and `NEXT_PUBLIC_UI_PREVIEW_MODE=false`
- [ ] Supabase OAuth providers and redirect URLs configured ([`SUPABASE_OAUTH_SETUP.md`](./SUPABASE_OAUTH_SETUP.md))
- [ ] `DATABASE_URL` points to Supabase transaction pooler (`:6543`)
- [ ] `STORAGE_BACKEND=s3` configured and `/api/health` reports storage reachable
- [ ] Modal `generation-health` reports `ok: true` and `asyncS3Enabled: true`
- [ ] End-to-end smoke test passes: sign-in (or `?invite=CODE`) → upload image → generate 3D → preview edit → create variant → export STL/GLB

---

## Security Rules

- Never commit `.env` or `.env.local` files or paste secrets into issues, logs, or screenshots.
- Never invoke Modal endpoints directly from client-side browser code; all compute calls pass through authenticated Next.js route handlers.
- Run `.\scripts\check-secrets.ps1` before publishing or pushing releases.
