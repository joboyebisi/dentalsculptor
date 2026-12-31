# Environment Variables Guide

## `.env` vs `.env.example`

| File | Purpose | Commit to Git? |
|------|---------|----------------|
| **`.env.example`** | Template with placeholder values and comments | ✅ Yes |
| **`.env`** | Your **real secrets** — read by Next.js at runtime | ❌ Never |

**Which one to use:** Edit **`.env`** only. Copy once from the template:

```bash
cd dentalsculptor-app
cp .env.example .env
```

---

## Full Supabase credentials (database + storage)

All from **one** Supabase project dashboard:

| Variable | Required | Where in Supabase |
|----------|----------|-------------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Settings → API → anon public |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Settings → API → service_role (**server only**) |
| `SUPABASE_STORAGE_BUCKET` | Yes | Storage → bucket name you create |
| `DATABASE_URL` | Yes | Settings → Database → URI |

Setup walkthrough: [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

---

## Minimum variables for live demo

Upload image → store in S3 → generate 3D with Modal → login → edit:

| Variable | Required? |
|----------|-----------|
| `UI_PREVIEW_MODE` | `false` |
| `NEXT_PUBLIC_UI_PREVIEW_MODE` | `false` |
| Clerk keys (6 vars) | Yes |
| Supabase (5 vars above) | Yes |
| Modal URLs + `MODAL_WEBHOOK_SECRET` | Yes |
| `STORAGE_BACKEND=s3` + AWS S3 credentials | Yes |
| `NEXT_PUBLIC_APP_URL` | Yes |

### Generation and edit-preview services

TRELLIS.2 generation and SDXL edit previews run on the deployed Modal services. Cold starts can take several minutes when scale-to-zero is active.

**2D edit preview:** `POST /api/projects/[id]/edit-preview` uses `MODAL_INPAINT_URL`. If Modal is unavailable, the editor returns an explicitly non-approvable illustrative preview.

The app also resizes large photos client-side before upload (max 1536px) to reduce upload + queue time.

Check server logs for Modal submission, polling, finalization, and storage timings.

**AWS:** Required for source images, generated GLBs, and Modal job outputs.

**PostHog:** Optional.

---

## Vercel

Add the same variables in **Project → Settings → Environment Variables**.

Use the **pooler** `DATABASE_URL` (port 6543) for production.

See [DEPLOYMENT.md](./DEPLOYMENT.md).
