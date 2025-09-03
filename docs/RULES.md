# Project Rules & Standards

Purpose

- Define tech stack, quality bars, and collaboration rules. Update as we learn.

## Tech Stack (proposed)

Confirm choices

[x] Framework: Next.js (App Router)
[x] Linter: ESLint (Next.js recommended)
[x] UI charts: shadcn/ui charts
[ ] UI charts: react-chartjs-2  
 [x] Use Tailwind CSS
[x] Detector: tiny_face_detector

- app/ or pages/: Next.js routes
- components/: reusable UI (Gauge, Chart, Consent, VideoPanel)
- lib/: algorithms (heuristics, smoothing, rolling metrics)
- hooks/: React hooks (useCamera, useModels, useStressIndex)
- public/models/: face-api.js models
- styles/: global styles or Tailwind config
- tests/: unit/integration
- docs/: documentation

## Coding Standards

- Use npx create-next-app@latest .
- Strict TypeScript; no any unless justified
- Prefer functional components and hooks; keep components pure
- No deep prop drilling; create small hooks for shared logic
- Avoid unnecessary renders (memoize where impactful)
- Error handling: fail visibly with user-friendly messages

## Lint/Format/CI

- ESLint: Next.js recommended + React hooks + import plugin
- Prettier: standard config; 2-space indent; semicolons
- CI checks: typecheck, lint, unit tests must pass

## Git Workflow

- Branch: feature/<short-name>, fix/<short-name>, docs/<short-name>
- Conventional Commits for messages
- Small PRs (200–400 LOC ideal); include screenshots/GIFs for UI changes
- Require 1 review approval; squash merge to main

## Testing Policy

- Unit: algorithms (rolling window, smoothing, heuristic)
- Integration: pipeline with mocked model outputs
- Manual QA: lighting scenarios, FPS, battery impact
- Accessibility: keyboard/focus/contrast checks per feature

## Performance Budgets

- First-interaction (video enabled) < 3s on laptop
- Models load < 5s on good network; show progress always
- Detection loop target 10–15 fps CPU-only
- Main thread tasks < 50ms budget; throttle when tab hidden

## Privacy & Data Handling

- Recording disabled by default; explicit opt-in required
- No frames or features sent to server by default
- No persistent storage unless user explicitly exports locally
- Clear consent copy; link PRIVACY.md in UI and README

## Accessibility Requirements

- Meets WCAG 2.1 AA for contrast and focus visibility
- Keyboard access for all controls; visible focus states
- Respect prefers-reduced-motion

## Security

- Lock allowed camera constraints; never auto-start
- Treat model URLs as static assets; verify integrity by pinning versions
- Avoid 3rd-party analytics that collect PII

## Release & Versioning

- Tag milestones (M1–M6)
- Semantic Versioning for public releases (if any)

## Ownership

- Product/PM: TBD
- Tech Lead: TBD
- Design: TBD

Amendments

- Propose changes via PR to this file with rationale
