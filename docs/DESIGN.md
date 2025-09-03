# Design Spec

Purpose

- Capture colors, typography, spacing, component behaviors, and accessibility rules for a consistent UI.

## Brand & Tone

- Calm, reassuring, and clinical. Avoid alarming colors or aggressive animations.

## Color System

Tokens (CSS variables). Tweak values during tuning; keep names stable.

Light theme

- --color-bg: #F8FAFC (slate-50)
- --color-surface: #FFFFFF
- --color-surface-2: #F1F5F9 (slate-100)
- --color-text: #0F172A (slate-900)
- --color-muted: #475569 (slate-600)
- --color-primary: #0EA5E9 (sky-500)
- --color-primary-ink: #082F49 (sky-950)
- --color-accent: #22D3EE (cyan-400)
- --color-success: #16A34A (green-600)
- --color-warning: #F59E0B (amber-500)
- --color-danger: #EF4444 (red-500)
- --color-border: #E2E8F0 (slate-200)

Dark theme

- --color-bg: #0B1220
- --color-surface: #0F172A (slate-900)
- --color-surface-2: #111827 (gray-900)
- --color-text: #E5E7EB (gray-200)
- --color-muted: #94A3B8 (slate-400)
- --color-primary: #38BDF8 (sky-400)
- --color-primary-ink: #E0F2FE
- --color-accent: #22D3EE (cyan-400)
- --color-success: #22C55E (green-500)
- --color-warning: #FBBF24 (amber-400)
- --color-danger: #F87171 (red-400)
- --color-border: #1F2937 (gray-800)

Useful zones for stress gauge

- Low: --color-success
- Medium: --color-warning
- High: --color-danger

## Typography

- Font: Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif
- Scale (rem): 3.0, 2.25, 1.5, 1.25, 1.125, 1.0, 0.875
- Line-height: 1.2 (display), 1.4 (body)
- Weights: 400, 500, 600

## Spacing & Radius

- Spacing scale (px): 4, 8, 12, 16, 20, 24, 32, 40
- Radius: 8 (default), 12 (surfaces), 999 (pill)
- Border width: 1px default; 2px on focus

## Component Guidelines

Consent banner/modal

- Prominent, first-run only (until accepted)
- Copy: clear purpose, data handling, link to privacy
- Primary action: “I understand and agree”; Secondary: “Not now”
- Colors: use primary for action; avoid red

Video panel

- Surface background, subtle border
- 16:9 container; responsive down to 320px
- Overlays: FPS and detection status in muted color

Gauge

- 0–100 scale; zones: 0–40 (green), 40–70 (amber), 70–100 (red)
- Needle animation: 150–250ms ease-out; respect reduce-motion
- Label: numeric value, zone label

Chart (live line)

- Stroke: 2px; smoothing off (accurate)
- Colors: stress line = --color-primary; baseline/threshold dashed in muted
- Grid lines subtle using --color-border
- Y-axis 0–100; X window last 60–120s

Buttons

- Primary: solid --color-primary on --color-surface; text on primary-ink if needed
- Secondary: outline using --color-border; hover lifts 2dp
- Focus: 2px outline with high contrast

Empty/Loading states

- Skeleton bars for chart; spinner for models loading
- Clear copy: “Loading models (≈2–5s)…”. Never block with no feedback.

## Accessibility

- Minimum contrast 4.5:1 for text; 3:1 for UI icons
- Focus visible on all interactive elements
- All functions are keyboard accessible (TAB/SHIFT+TAB/ENTER/SPACE)
- Reduced motion respected via prefers-reduced-motion
- Video controls labeled with aria attributes

## Layout & Breakpoints

- Container max width: 1200px
- Breakpoints (px): 640, 768, 1024, 1280
- Sidebar-free; single column on mobile; 2-up (video | analytics) on desktop

## CSS Variables (example scaffold)

:root {
/_ Light _/
--color-bg: #F8FAFC;
--color-surface: #FFFFFF;
--color-text: #0F172A;
--color-primary: #0EA5E9;
--color-warning: #F59E0B;
--color-danger: #EF4444;
--color-border: #E2E8F0;
}

[data-theme="dark"] {
--color-bg: #0B1220;
--color-surface: #0F172A;
--color-text: #E5E7EB;
--color-primary: #38BDF8;
--color-warning: #FBBF24;
--color-danger: #F87171;
--color-border: #1F2937;
}

## Assets

- Icons: minimal; prefer outline style
- Illustrations: optional; avoid distraction

## Notes / To Decide

- Tailwind vs CSS Modules + variables
- Gauge visual style (needle vs arc fill)
- Dark mode default (system vs manual toggle)
