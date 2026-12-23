# Project Specifications: AEO & AI-Search Brand Visibility Monitor

**Status:** Approved for Tier 1 (MVP 1)  
**Product Stream:** Sales & Marketing / Answer Engine Optimization (AEO)  
**Design System Authority:** `instructions/design.md` (*Telemetry Observatory* v1.0 — overrides any conflicting visual guidance in other files)

---

## 1. Inputs

- **Buyer-Intent Prompt Cohort:** 100 curated B2B SaaS buyer-intent prompts evenly distributed across 5 funnel stages (`discovery`, `comparison`, `pricing_roi`, `integration`, `security_compliance`).
- **Engines Tracked:** `ChatGPT`, `Perplexity`, `Gemini`, `Claude`.
- **Brand & Competitor Set:** Primary brand `AcmeCloud` vs. 4 rivals (`RivalOne`, `BetaStack`, `NovaOps`, `PulseIQ`).
- **Interactive Controls (Tier 1):** Engine multi-select filter, funnel stage selector, text search (prompt text & cited domains), anomaly triage toggles (`Excluded Only`, `Drift > 10%`), sentiment role filter, simulated prompt execution trigger, and schema remediation status toggles (`Open`, `In Review`, `Fixed`).
- **Future Inputs (Tier 2–3):** Target URLs, raw HTML / JSON-LD snippets, CSV/JSON cohort imports, `.env` LLM API keys, workspace member invites.

---

## 2. Workflows

### Tier 1: MVP 1 — Zero-Config Prototype (Active Target)
1. **Cohort Triage & Overview:** Inspect top-level Share-of-Citation (SoC) %, Recommendation Rate %, Average Competitor Gap, and Projected Schema Lift calculated purely from in-memory data.
2. **Competitor & Funnel Diagnostics:** Identify which rivals win citation share overall and which buyer-intent funnel stages suffer the lowest coverage.
3. **Prompt Benchmark Exploration:** Search and filter all 100 prompts; inspect role badges (`recommended`, `compared`, `caveated`, `excluded`).
4. **Citation Evidence Inspection:** Click any prompt row to open the slide-over Citation Evidence Drawer showing the exact excerpt, cited domains, competitor overlap, and data provenance (`synthetic`).
5. **Simulated Prompt Run:** Append a deterministic `MentionLog` snapshot with today's timestamp and immediately recompute row badges and global KPIs.
6. **Schema & Fix Remediation Loop:** Review 12 prioritized JSON-LD / entity-grounding gaps (`Organization`, `SoftwareApplication`, `Product`, `FAQPage`, `sameAs`), copy valid formatted JSON-LD snippets, and mark items `Fixed` to watch Projected SoC Lift update immediately with toast confirmation.
7. **Client-Side Exports:** Download the filtered benchmark matrix or audit logs as CSV or JSON.

### Tier 2: MVP 2 — Live Server & LLM Integration (Post-MVP)
- Server-side API routes (`POST /api/aeo/run-prompt`, `POST /api/aeo/run-cohort` with SSE streaming, `POST /api/aeo/audit-schema`).
- `.env`-managed keys (`GEMINI_API_KEY`, `OPENAI_API_KEY`) never exposed to client bundles.
- Loading skeletons, retry banners, SSRF-safe HTML/JSON-LD extraction, and graceful mock fallback on 429/503.

### Tier 3: Enterprise Scaling (Post-MVP)
- Supabase/Postgres append-only telemetry with Row Level Security (RLS).
- Auth middleware & RBAC (`viewer`, `editor`, `admin`).
- Recharts trend/breakdown visualizations and `light` / `dark` / `system` theme toggle.

---

## 3. Tools & Stack

- **UI & Build:** React 18, Vite 5 (Node 18 compatible), strict TypeScript 5 (`strict: true`, zero `any`), `pnpm`.
- **Styling:** Tailwind CSS v3 + CSS custom properties strictly encoding `instructions/design.md` (*Telemetry Observatory* palette, `Inter` + `JetBrains Mono` with `tabular-nums`, `2px`/`4px` micro-radii, `1px` hairline borders, flat-first shadows, zero default Shadcn/UI presets).
- **Icons:** `lucide-react` (1.5px crisp strokes paired with text labels).
- **Validation:** `zod` for domain types and future API/JSON-LD payload validation.
- **Future Additions:** Recharts (Tier 3), Supabase/Postgres (Tier 3), `gh-pages` (deployment once confirmed).

---

## 4. Expected Outputs

- **Share-of-Citation (SoC) %:** `brand mentions / total category mentions` across the filtered cohort.
- **Recommendation Rate %:** `recommended prompts / total prompts` in the filtered cohort.
- **Top Competitor Gap:** `AcmeCloud SoC % − top rival SoC %` (in percentage points).
- **Projected Schema Lift:** Estimated SoC % lift based on `Fixed` remediation items' `impactScore`.
- **Evidence Drawer:** Verbatim engine excerpt, sentiment role, cited domains with provenance tag (`synthetic` / `cached` / `grounded`), and competitor mentions.
- **Remediation Queue:** Copyable, valid JSON-LD patch snippets sorted by impact vs. effort.
- **Exports:** Filtered cohort CSV and JSON downloads.

---

## 5. Data Storage

- **Tier 1 (Active):** Deterministic in-memory TypeScript fixtures (`src/data/mockBenchmark.ts`) managed in React state (`src/hooks/useAeoStore.ts`). Zero external APIs or databases required.
- **Tier 2:** Server-side ephemeral cache and streaming runs.
- **Tier 3:** Append-only Supabase/Postgres tables (`workspaces`, `buyer_prompts`, `mention_logs`, `schema_audits`) with RLS.

---

## 6. Deployment Target

- **GitHub Pages (`gh-pages` from `dist/`):** `vite.config.ts` uses `base: './'` locally and will be updated to `/YOUR-REPOSITORY-NAME/` upon confirmation before publishing.
- **Mandatory Gate:** Explicit user confirmation is required before pushing to GitHub or deploying.

---

## 7. Definition of Done (Tier 1 / MVP 1)

- [ ] `pnpm exec tsc --noEmit` passes with zero errors and zero `any`.
- [ ] `pnpm run build` outputs a clean production bundle in `dist/`.
- [ ] All 100 prompts (20 per funnel stage) render across 4 engines with deterministic rival logs.
- [ ] KPIs recalculate instantaneously from `src/lib/metrics.ts` on every filter, triage toggle, simulated run, and schema status change.
- [ ] Clicking any prompt opens the Citation Evidence Drawer with exact excerpt, cited domains, and provenance badge.
- [ ] Marking a schema fix as `Fixed` updates `Projected Schema Lift` and triggers a toast; Copy JSON-LD copies valid JSON-LD.
- [ ] Strict visual fidelity to `instructions/design.md` (canvas `#060911`, surface `#0D1320`, elevated `#131B2E`, hairline borders, `2px`/`4px` radii, flat elevation, `Inter` + `JetBrains Mono` tabular numerals).

