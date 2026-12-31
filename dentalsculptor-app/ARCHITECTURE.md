# DentalSculptor — Application Architecture

## System Purpose

DentalSculptor is an AI-aided 3D content authoring studio for:
- Educator-led VR-haptic dental teaching case creation
- Controlled pilot studies and doctoral research instrumentation
- Scalable institutional and commercial dental learning workflows

## Core Principles

1. **Generative–Deterministic Separation** — AI proposes an immutable master reconstruction (*M*<sub>0</sub>); RC-DGE constrains local teaching edits; educators govern preview approval and release.
2. **Research by Design** — Key authoring, preview, acceptance/rejection, and export interactions generate structured provenance and research telemetry.
3. **Clinical Precision UI** — Neutral specimen viewport paired with dark instrument chrome and transparent simulator haptic-tier disclosures.

## Database Schema

Defined in [`prisma/schema.prisma`](./prisma/schema.prisma) (PostgreSQL via Prisma 7 + `@prisma/adapter-pg`):

| Model | Purpose |
| :--- | :--- |
| `User` | Supabase-synced educator/student/researcher profile, institution, consent, and onboarding status |
| `Project` | Teaching case container with status, publishing visibility, instructions, hints, and feedback |
| `DentalModel` | Source image, generated 3D asset URL/key, mesh metadata, and processing stage |
| `GenerationJob` | Asynchronous Modal reconstruction job status, quality preset, seed, timings, and quality metrics |
| `EditJob` | Versioned RC-DGE / Nano3D revision jobs with camera state, region masks, operation, and accept/reject status |
| `Annotation` | 3D surface markers and region annotations with educational text |
| `LearningObjective` / `Assessment` | Structured pedagogical goals and student checks |
| `CommunityProject` / `Like` / `Bookmark` / `Comment` | Public gallery publishing, attribution, cloning, and engagement |
| `StudentAssignment` | Educator-to-student case assignment, reflection, and feedback |
| `ResearchEvent` / `SurveyResponse` | Server-verified interaction telemetry (25+ event types) and Likert survey data |
| `ProjectVersion` | Version snapshots for auditable revision history |

### Enums

- `UserRole`: `EDUCATOR`, `STUDENT`, `RESEARCHER`, `ADMINISTRATOR`
- `ProjectStatus`: `DRAFT`, `PROCESSING`, `READY`, `PUBLISHED`, `ARCHIVED`
- `PublishingLevel`: `PRIVATE`, `CLASSROOM`, `INSTITUTION`, `COMMUNITY`, `PUBLIC`
- `GenerationJobStatus` / `EditJobStatus`: `QUEUED`, `RUNNING`, `COMPLETED`, `FAILED`, `CANCELLED`

## Authentication & Access Flow

```text
Landing (/) → Sign Up / Sign In (Supabase Auth: OAuth + Email)
            → Research Consent (/consent)
            → Onboarding (/onboarding)
            → Educator Dashboard (/dashboard) / Studio (/editor/[id])
```

- Session handling uses `@supabase/ssr` via `src/proxy.ts` and `src/lib/supabase/middleware.ts`.
- Invited research testers can access the public generation workbench via `?invite=<RESEARCH_GENERATION_ACCESS_CODE>`.
- `/research` routes and research export APIs are strictly role-gated to `RESEARCHER` and `ADMINISTRATOR`.
- Setting `UI_PREVIEW_MODE=true` enables offline interface preview at `/editor/preview-project-1`.

## 3D Authoring Studio Architecture

```text
┌──────────────┬─────────────────────────┬──────────────────────┐
│ Source &     │   Interactive 3D Canvas │  Tools, Parts &      │
│ Case Context │   (Three.js / R3F)      │  Clinical Properties │
│              │   Mask Brush · Regions  │  Case Recipes        │
│              │   Revision Comparison   │  Export Wizard       │
└──────────────┴─────────────────────────┴──────────────────────┘
```

- **Generation:** `POST /api/generate/mesh` dispatches async Modal GPU jobs (`TRELLIS.2`) and polls status until S3 persistence completes.
- **Bounded Editing:** `POST /api/projects/[id]/edit-preview` produces a masked 2D preview; approval dispatches `POST /api/projects/[id]/edit-jobs` to the Modal RC-DGE / Nano3D workers.
- **Export:** `POST /api/projects/[id]/export` validates triangle budgets, watertightness, and physical scale (`mm` / `meters`) for Simodont, SimtoCARE, Virteasy, Meta Quest, PowerPoint 3D, and ZIP teaching bundles.

## Deployment Topology

```text
Browser / Meta Quest (WebXR)
  └── Vercel (Next.js 16 App Router + Route Handlers)
        ├── Supabase Auth + PostgreSQL (Transaction Pooler :6543)
        ├── AWS S3 (Primary private 3D/image asset storage) / Supabase Storage fallback
        ├── Modal Compute (TRELLIS.2 GPU · RC-DGE CPU · Nano3D GPU · Inpaint)
        └── PostHog (Optional product analytics)
```
