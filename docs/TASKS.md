# Tasks & To-Do

This is the living, checkable plan. Mark items as done with [x], keep notes inline, and link PRs next to items.

How we use this file

- Owner: add your GitHub handle in parentheses
- Due: put a target date if helpful (YYYY-MM-DD)
- PR: link to implementation PR when opened/merged
- Status tags: [blocked], [wip], [review], [done]

## Milestones

- M1: Project scaffold, rules, and design tokens in place
- M2: Video UI + consent gate working end-to-end (no detection yet)
- M3: Per-frame detection + expression extraction (baseline)
- M4: Rolling features + stress heuristic + smoothing
- M5: UI polish (gauge + chart) and threshold tuning
- M6: Privacy review, docs, and preview deployment

## 1) Project Setup

- [x] Initialize Next.js app (TypeScript, App Router)
- [x] Add dependencies: face-api.js, shadcn/ui
- [x] Configure ESLint + Prettier; optional: Husky + lint-staged + commitlint
- [x] Add Node version file (.nvmrc) and engines in package.json
- [x] Define env handling strategy (no secrets needed initially)

## 2) Assets & Models

- [x] Create /public/models
- [x] Add required face-api.js models (from official repo)
  - [ ] Face detector (choose: tiny_face_detector OR ssd_mobilenetv1)
  - [ ] Face landmarks (68)
  - [ ] Face expression recognition
- [ ] Document model file sizes and load strategy (lazy vs eager)

## 3) Core Features

- [x] Next.js page with video UI (camera preview, start/stop)
- [ ] Consent gate: disabled by default; explicit user opt-in to enable camera
- [ ] Per-frame detection & expression extraction (fps target: 10–15 on laptop CPU)
- [ ] Rolling features (moving avg/std/peaks) across N seconds
- [ ] Simple stress heuristic (weighted expressions + volatility)
- [ ] Smoothing/filter (e.g., EMA) for display stability
- [ ] Gauge component (zones: low/med/high)
- [ ] Chart component (live line chart of stress index over time)

## 4) Privacy & Compliance

- [ ] Consent text copy and UX (banner/modal + link to policy)
- [ ] Recording disabled by default (no storage)
- [ ] No network upload of frames or features by default
- [ ] Add PRIVACY.md page and link in app footer

## 5) Testing & QA

- [ ] Manual tests across lighting (dim/bright/backlit), skin tones, glasses, beards
- [ ] Evaluate CPU load and battery impact; adjust detection interval if needed
- [ ] Unit tests for heuristic and smoothing functions
- [ ] Integration test for pipeline (mock WebRTC + model outputs where possible)
- [ ] Threshold tuning session with 3–5 people; record chosen values in RULES.md

## 6) Delivery & Ops

- [ ] Update root README with run/tune instructions and known limitations
- [ ] Add preview deployment (e.g., Vercel) with protected URL
- [ ] Tag M1–M6 releases

## Backlog / Nice-to-haves

- [ ] Dark mode auto based on OS setting
- [ ] Export anonymized session summary (local-only CSV)
- [ ] PWA install with offline model caching

## Definition of Done (per feature)

- Tests updated/added (unit + smoke)
- Accessibility checked (keyboard, focus, contrast)
- Performance acceptable (target fps met; no console errors)
- Docs updated (README or relevant docs/\*)
- Reviewed and approved in PR
