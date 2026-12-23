# AEO & AI-Search Brand Visibility Monitor

A **Telemetry Observatory** prototype for tracking brand visibility, Share-of-Citation (SoC), positioning roles, and structured-data remediation across conversational AI answer engines (`ChatGPT`, `Perplexity`, `Gemini`, `Claude`).

## Current Tier: Tier 1 (MVP 1 — Zero-Config Prototype)

- **100-Prompt Buyer-Intent Benchmark** distributed evenly across 5 funnel stages (`discovery`, `comparison`, `pricing_roi`, `integration`, `security_compliance`).
- **Pure Metrics Engine (`src/lib/metrics.ts`)** computing Share-of-Citation (SoC) %, Recommendation Rate %, Top Rival Gap, Funnel Stage Coverage, and Projected Schema Lift with zero hardcoded KPIs.
- **Citation Evidence Drawer** exposing verbatim excerpts, cited domains (`owned` vs. `3rd-party`), provenance badges (`synthetic`), and competitor overlap.
- **Schema & Fix Queue** prioritized by impact vs. effort with copyable JSON-LD patches and live status toggles (`Open`, `In Review`, `Fixed`).
- **About & Guide** self-contained learning page covering the problem flow, domain glossary, architecture pipeline, stakeholders, consulting valuations, resume bullets, and the verbatim AI vibe-coding prompt runway.
- **Client-Side Exports** (CSV & JSON) of the filtered benchmark cohort.

## Local Development

```bash
pnpm install
pnpm run dev
```

## Build & Typecheck

```bash
pnpm run typecheck
pnpm run build
```

## GitHub Pages Deployment

```bash
pnpm run deploy
```

Ensure GitHub **Settings > Pages** is configured to deploy from the `gh-pages` branch.

- **Live URL:** https://domainschool.github.io/AEO-AI-Search-Brand-Visibility-Monitor/
