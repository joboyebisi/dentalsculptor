<div align="center">

<img src="./logo.png" alt="DentalSculptor" width="80" />

<h1>DentalSculptor</h1>

<p><strong>AI-Aided 3D Dental Reconstruction and Bounded Content Authoring for VR-Haptic Training</strong></p>

<p>
  <a href="https://dentalsculptor.vercel.app/"><img src="https://img.shields.io/badge/Live_Studio-dentalsculptor.vercel.app-0F3D91?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Studio" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-1E293B?style=for-the-badge" alt="MIT License" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/PyTorch-0B192C?style=flat-square&logo=pytorch&logoColor=EE4C2C" alt="PyTorch" />
  <img src="https://img.shields.io/badge/Three.js_%2F_R3F-0B192C?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Next.js_16-0B192C?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-0B192C?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Modal_GPU-0B192C?style=flat-square&logo=nvidia&logoColor=76B900" alt="Modal GPU" />
</p>

<br/>

<img src="./docs/assets/hero-pipeline.svg" alt="DentalSculptor Pipeline: Reference Input to 3D Reconstruction, Bounded Editing, and VR-Haptic Export" width="100%" />

</div>

---

## Overview

Authoring custom 3D dental teaching cases for VR-haptic simulators typically requires weeks of specialist 3D modelling and manual tuning. **DentalSculptor** is a deep-learning research platform and browser studio that combines neural 3D reconstruction with deterministic, region-constrained geometry editing—keeping clinical judgement and approval with the educator.

<table>
  <tr>
    <td width="33%" valign="top">
      <strong>01 · Reconstruct</strong><br/>
      <sub>Generate an inspectable 3D tooth proposal from a dental image while retaining the source and an immutable master mesh for side-by-side comparison.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>02 · Constrain &amp; Edit</strong><br/>
      <sub>Paint the target region, preview the masked edit in 2D, and apply deterministic clinical operations (fractures, cavities, endo access, crown prep) without distorting untouched anatomy.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>03 · Verify &amp; Export</strong><br/>
      <sub>Accept or revert versioned 3D revisions, publish to the shared case library, or export watertight <code>STL</code>, <code>PLY</code>, and <code>GLB</code> assets for VR and haptic simulators.</sub>
    </td>
  </tr>
</table>

---

## Research & Release Track

- [x] **Interactive 3D Authoring Studio** — Web workspace for reconstruction, region masking, 2D preview approval, and reversible 3D variants (`dentalsculptor-app`)
- [x] **Bounded Geometry Engine** — Deterministic, region-constrained teaching-case operations and simulator export (`dentalsculptor-ml`)
- [ ] **SOTA 3D Dental Reconstruction** — High-fidelity, watertight tooth reconstruction model, pretrained checkpoints, and evaluation benchmark
- [ ] **Multilayer Internal Anatomy** — Volumetric enamel, dentin, and pulp representations for tissue-specific haptic simulation
- [ ] **Open Assets & Publications** — Curated teaching-case asset pack, reproducibility bundle, and forthcoming papers

---

## Quick Start

### Web Studio (`dentalsculptor-app`)

```bash
git clone https://github.com/joboyebisi/dentalsculptor.git
cd dentalsculptor/dentalsculptor-app
npm install
cp .env.example .env.local   # See docs/ENV.md for configuration
npm run db:push
npm run dev
```

For offline interface inspection without database or GPU services, set `UI_PREVIEW_MODE=true` and `NEXT_PUBLIC_UI_PREVIEW_MODE=true` in `.env.local` and visit `http://localhost:3000/editor/preview-project-1`.

### ML & Geometry Services (`dentalsculptor-ml`)

```bash
cd dentalsculptor-ml
pip install -r requirements.txt -r requirements-research.txt pytest
pytest
```

---

## Repository Structure

```text
DentalSculptor/
├── dentalsculptor-app/     # Next.js 16 + Three.js/R3F educator authoring studio
├── dentalsculptor-ml/      # Modal GPU reconstruction workers, geometry engine & ML pipeline
├── infrastructure/         # Cloud object-storage templates (AWS S3)
└── docs/                   # Architecture, deployment, clinical workflows & research notes
```

---

## Responsible Use

DentalSculptor is a research and educational authoring platform. Reconstructed and edited 3D models are proposals intended for educator review and training—they are **not** certified medical devices, diagnostic tools, or patient-specific clinical reconstructions. Restricted patient datasets and third-party weights are excluded from this repository.

## License

Source code is released under the [MIT License](./LICENSE). Third-party models and datasets retain their respective licences.
