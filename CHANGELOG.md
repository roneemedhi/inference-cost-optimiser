# Changelog

## [2.1.0] - 2026-12-31
- External pre-paint theme.js with saved choice, else system preference, WCAG AA text in both themes, 48px controls, overlap-free layout 320 to 2560px.
- CSP _headers kept with external scripts only, script-src 'self' plus the auth host, no unsafe-inline.
- Requests are limited to 100 to 10,00,000 a day and other inputs to their stated ranges in this planner, anything outside is limited and explained below. Scores never NaN or Infinity. No interactive 3D, this planner is clearer flat.


## 2.0.0, 2026-12-22
- Major unique redesign: bespoke first-viewport silhouette and page architecture for this app (finops · cost per successful outcome), anti-slop art direction, purposeful motion. Core workflow, calculations, export, 710-term Atlas, engineering hardening and footer preserved.

## 1.2.0, 2026-12-22
- Unique finops UI/UX archetype: distinct layout, navigation, typography, chart and Atlas styling, plus a live interactive stage (finops waterfall) wired to the dashboard result. Core workflow, calculations, export, Atlas, engineering hardening and footer preserved.

## 1.1.0, 2026-12-22
- Engineering hardening: ENGINEERING.md concept map, _headers CSP/HSTS and cache rules, health.json, robots/sitemap/manifest/404/security.txt, error boundary, offline state, input sanitisation, versioned localStorage schema with migration, idempotent exports, fetch timeout/retry/backoff/circuit breaker, feature flags, expanded tests, Dependabot.

## 1.0.0, 2026-12-22
- Initial public release with dashboard, AI Concept Atlas, export and accessibility support.
