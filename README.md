<div align="center">

<img src="./logo.png" alt="DentalSculptor" width="84" />

<h1>DentalSculptor</h1>

<h3>AI-Aided 3D Content Authoring for Educator-Led VR-Haptic Dental Training</h3>

<p>
  <strong>Job Oyebisi</strong><br/>
  <sub>Queen Mary University of London &nbsp;&middot;&nbsp; EPSRC CDT in Data-Centric Engineering</sub><br/>
  <sub><em>BARDES Conference 2026</em></sub>
</p>

<p>
  <a href="https://dentalsculptor.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-dentalsculptor.vercel.app-0F3D91?style=flat-square&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://youtu.be/_k1b-IaoP_8"><img src="https://img.shields.io/badge/Video-YouTube-991B1B?style=flat-square&logo=youtube&logoColor=white" alt="Demo Video" /></a>
  <a href="#news"><img src="https://img.shields.io/badge/Venue-BARDES_2026-0D9488?style=flat-square" alt="BARDES 2026" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" alt="MIT License" /></a>
</p>

</div>

<p align="center">
  <img src="./docs/assets/framework-figure.svg" alt="DentalSculptor Generative-Deterministic Framework" width="100%" />
</p>

<p align="center">
  <sub><strong>Figure 1.</strong> The <strong>DentalSculptor</strong> generative&ndash;deterministic framework. An image-conditioned 3D reconstruction model proposes an immutable master tooth (<em>M</em><sub>0</sub>), region-constrained geometry editing applies clinical modifications strictly inside the educator&rsquo;s marked surface region (&Omega; &sub; &part;<em>M</em><sub>0</sub>), and educator review governs acceptance, reversion, and simulator export.</sub>
</p>

---

## News

- **`[2026-09]`** Presented **DentalSculptor** at **BARDES Conference 2026** (*Queen Mary University of London*).
- **`[2026-09]`** Live browser authoring studio deployed at [dentalsculptor.vercel.app](https://dentalsculptor.vercel.app/) with guided clinical cases, 2D preview approval, reversible 3D variants, and simulator export.
- **`[Upcoming]`** SOTA 3D dental reconstruction model, multilayer internal anatomy (enamel, dentin, pulp), curated benchmark assets, and paper release.

---

## Abstract

Dental educators know the clinical scenarios their students need to practise, yet authoring custom 3D cases for VR-haptic simulators remains slow and specialist-dependent&mdash;reported workflows require **2&ndash;4 months** for a patient avatar and **2&ndash;3 weeks** per case-specific haptic object and tuning *(Pasqualini et al., 2026)*.

**DentalSculptor** introduces a **generative&ndash;deterministic framework** that places educator expertise at the centre of 3D content authoring:

- **AI Generation:** Reconstructs a 3D tooth proposal from a single reference image and preserves the source alongside an immutable master mesh (*M*<sub>0</sub>).
- **Bounded Editing:** Constrains clinical teaching edits (cusp fracture, Class I/II cavity, endodontic access, crown reduction, caries appearance) strictly to an educator-painted surface region with a 2D preview approval gate.
- **Educator Approval & Delivery:** Retains reversible 3D revisions (*M*<sub>1</sub>, &hellip;, *M*<sub>k</sub>) for side-by-side inspection against *M*<sub>0</sub>, with export to `STL`, `PLY`, `GLB`, and WebXR for VR-haptic dental simulators (Simodont, SimtoCARE, Virteasy, Meta Quest).

---

## Release Plan

- [x] Interactive 3D educator authoring studio (`dentalsculptor-app`)
- [x] Region-constrained dental geometry editing & reversible variant workflow (`dentalsculptor-ml`)
- [x] Simulator-oriented `STL` / `PLY` / `GLB` export & community case sharing
- [ ] High-fidelity SOTA 3D dental reconstruction model & pretrained weights
- [ ] Multilayer internal anatomy (enamel, dentin, pulp) for tissue-specific haptics
- [ ] Public evaluation benchmark & sample teaching-case asset pack

---

## Quick Start

```bash
git clone https://github.com/joboyebisi/dentalsculptor.git
cd dentalsculptor/dentalsculptor-app
npm install
cp .env.example .env.local   # Configure env vars (see docs/ENV.md)
npm run db:push
npm run dev
```

For offline UI inspection without database or GPU services, set `UI_PREVIEW_MODE=true` and `NEXT_PUBLIC_UI_PREVIEW_MODE=true` in `.env.local` and open `http://localhost:3000/editor/preview-project-1`.

To run the ML & geometry contract tests:

```bash
cd dentalsculptor-ml
pip install -r requirements.txt -r requirements-research.txt pytest
pytest
```

---

## Repository Structure

```text
DentalSculptor/
├── dentalsculptor-app/     # Next.js 16 + Three.js/R3F educator studio & APIs
├── dentalsculptor-ml/      # Modal GPU reconstruction workers, RC-DGE geometry & ML research
├── infrastructure/         # Cloud storage infrastructure templates (AWS S3)
└── docs/                   # Architecture, deployment, clinical workflows & research notes
```

---

## Acknowledgements & Ethics

Developed at **Queen Mary University of London** within the **EPSRC Centre for Doctoral Training in Data-Centric Engineering**.

DentalSculptor is an educational authoring and research platform. Generated and edited 3D assets are proposals for educator review and are **not** certified medical devices, diagnostic tools, or patient-specific clinical reconstructions. Restricted patient datasets and third-party model weights are excluded from this repository.

## License

Source code is released under the [MIT License](./LICENSE). Third-party models and datasets retain their respective licences.
