# AEO & AI-Search Brand Visibility Monitor: Three-Tier Vibe-Coding Prompts

Use these prompts sequentially in any AI app builder (Claude, Lovable, Cursor, Google Antigravity, etc.). Run one tier at a time, inspect the working build, and move to the next tier only after the previous tier passes its verification check.

---

## Tier 1: MVP 1 — Zero-Config Prototype (Mock State & Immediate UI Logic)

### Prompt 1.1 — Scaffold, Layout, and Local Mock Data

> **Goal:** Establish project structure, strict TypeScript domain types, and a deterministic 100-prompt synthetic benchmark with zero external APIs.

```text
Build a zero-config React + TypeScript + Tailwind CSS web app called "AEO & AI-Search Brand Visibility Monitor" (no backend, no API keys required).

1. Create strict TypeScript types in `src/types/aeo.ts`:
   - `FunnelStage`: 'discovery' | 'comparison' | 'pricing_roi' | 'integration' | 'security_compliance'
   - `SentimentRole`: 'recommended' | 'compared' | 'caveated' | 'excluded'
   - `EngineName`: 'ChatGPT' | 'Perplexity' | 'Gemini' | 'Claude'
   - `BuyerPrompt`: `{ id, text, stage, persona, priorityWeight }`
   - `MentionLog`: `{ id, promptId, engine, runDate, brandMentioned, sentimentRole, citedDomains, competitorMentions, excerpt }`
   - `SchemaAuditItem`: `{ id, pageUrl, schemaType, status, missingField, recommendedFix, impactScore, effortLevel }`

2. Create a local mock dataset in `src/data/mockBenchmark.ts`:
   - Exactly 100 realistic B2B/B2C buyer-intent prompts distributed evenly across the 5 `FunnelStage` values.
   - Deterministic `MentionLog` entries linking our brand ("AcmeCloud") and 4 competitors ("RivalOne", "BetaStack", "NovaOps", "PulseIQ") across all 4 engines.
   - 12 realistic `SchemaAuditItem` records covering `Organization`, `SoftwareApplication`, `Product`, `FAQPage`, and `sameAs` entity gaps.

3. Create a clean utility in `src/lib/metrics.ts` that calculates strictly from in-memory data:
   - Share-of-Citation (SoC) % = brand mentions / total category mentions in the filtered cohort
   - Recommendation Rate % = recommended / total prompts in filtered cohort
   - Average Competitor Gap (our SoC minus top rival SoC)
   - Zero hardcoded KPI numbers in UI components.

4. Build the initial App Shell with a left sidebar navigation and 4 views:
   - Overview Dashboard (KPI cards + competitor SoC bar/comparison table)
   - Prompt Benchmark Explorer (searchable/filterable table of all 100 prompts)
   - Citation Audit Drawer (clicking any prompt opens a slide-over panel showing the exact mock engine excerpt, cited domains, and sentiment badge)
   - Schema & Fix Queue (prioritized list sorted by impactScore vs. effortLevel)

```

### Prompt 1.2 — Interactive Filtering & Immediate State Changes

> **Goal:** Make every filter, simulation, and remediation action update state immediately in memory.

```text
Enhance Tier 1 with interactive local state management (no page reloads, no backend):

1. Add global filter controls in the top bar:
   - `EngineName` multi-select filter (All, ChatGPT, Perplexity, Gemini, Claude)
   - `FunnelStage` dropdown filter
   - Search input filtering prompt text and cited domains
   - Ensure all KPI cards, competitor rankings, and tables recalculate instantly from the filtered subset using `src/lib/metrics.ts`.

2. Add a "Simulate Prompt Run" button in the Prompt Benchmark Explorer:
   - Appends a new deterministic mock `MentionLog` entry in React state with today's timestamp and immediately updates the prompt's badge and global SoC KPIs.

3. Add status toggles ("Open", "In Review", "Fixed") to each item in the Schema & Fix Queue:
   - When marked "Fixed", recalculate an estimated "Projected SoC Lift" metric in the Overview header and show a toast notification.
   - Add a "Copy JSON-LD Snippet" button on each fix card that copies a valid, formatted JSON-LD code block to the clipboard.

```

**Tier 1 Verification Check:** All 100 prompts render, filters recompute KPIs accurately with zero console errors, clicking a prompt opens the evidence excerpt drawer, and marking a schema fix as "Fixed" updates projected lift immediately.

---

## Tier 2: MVP 2 — Live Server, Async Streams & LLM Integration (`.env`)

### Prompt 2.1 — Server Environment, Secure `.env`, and Loading Skeletons

> **Goal:** Introduce server-side routes, environment variable hygiene, and graceful async UI states.

```text
Upgrade the app to Tier 2 by adding a server-side API layer (Next.js App Router API routes or Express/Vite proxy server, matching the existing stack):

1. Environment configuration:
   - Create `.env.example` with placeholders for:
     - `GEMINI_API_KEY=`
     - `OPENAI_API_KEY=`
     - `BRAND_NAME=AcmeCloud`
     - `COMPETITOR_LIST=RivalOne,BetaStack,NovaOps,PulseIQ`
   - Ensure NO API keys are ever imported or exposed in client-side bundles. Validate env vars on the server and return a clear 503 JSON message with a fallback flag when keys are missing.

2. Create loading state skeletons and error boundaries:
   - Build reusable shimmer skeleton components (`KpiSkeleton`, `TableSkeleton`, `DrawerSkeleton`).
   - Add inline error banners with a "Retry" button and a "Use Mock Benchmark" fallback toggle if an external API call times out or hits a rate limit.

```

### Prompt 2.2 — Live LLM Prompt Runner & Structured JSON-LD Audit

> **Goal:** Replace mock simulation with live Gemini/OpenAI calls that stream progress and return validated structured output.

```text
Implement live asynchronous LLM integration on the server side:

1. Create `POST /api/aeo/run-prompt`:
   - Accepts `{ promptId, promptText, brandName, competitors, engine }`.
   - Calls Gemini or OpenAI via server-side SDK using `.env` keys.
   - Enforces a strict structured JSON response schema:
     `{ brandMentioned: boolean, sentimentRole: 'recommended' | 'compared' | 'caveated' | 'excluded', competitorMentions: string[], citedDomains: string[], excerpt: string, reasoning: string }`.
   - Validates the parsed payload with Zod before returning it to the client.

2. Create `POST /api/aeo/run-cohort` with streaming progress (SSE or ReadableStream):
   - Executes a selected batch of prompts (e.g., 5–10 prompts) asynchronously with concurrency control (max 3 in parallel) and exponential backoff on 429 errors.
   - Streams each completed prompt result back to the UI so the dashboard table and KPI cards update live as results arrive.

3. Create `POST /api/aeo/audit-schema`:
   - Accepts a target URL or pasted HTML/JSON-LD snippet.
   - Fetches and parses `<script type="application/ld+json">` blocks deterministically on the server (with timeout and SSRF protection), then sends the extracted schema summary to the LLM to generate prioritized, valid JSON-LD remediation snippets.

```

**Tier 2 Verification Check:** Running a single prompt or a small cohort streams real structured responses from Gemini/OpenAI using `.env` keys, skeleton loaders appear cleanly during requests, and missing/invalid keys gracefully fall back without crashing the UI.

---

## Tier 3: Scaling for Enterprises — Persistence, Auth, Charts & Dark Mode

### Prompt 3.1 — Persistent Database Layer (Supabase / Postgres)

> **Goal:** Replace ephemeral state with normalized, multi-tenant Postgres tables and historical snapshots.

```text
Upgrade the app to Tier 3 persistence using Supabase (PostgreSQL):

1. Create SQL migrations in `supabase/migrations/001_init_aeo.sql`:
   - `workspaces` (`id`, `name`, `brand_name`, `competitors_json`, `created_at`)
   - `buyer_prompts` (`id`, `workspace_id`, `text`, `stage`, `persona`, `priority_weight`, `is_active`)
   - `mention_logs` (`id`, `workspace_id`, `prompt_id`, `engine`, `brand_mentioned`, `sentiment_role`, `competitor_mentions`, `cited_domains`, `excerpt`, `reasoning`, `run_at`) — append-only for historical trend tracking
   - `schema_audits` (`id`, `workspace_id`, `page_url`, `schema_type`, `status`, `missing_field`, `recommended_fix`, `impact_score`, `effort_level`, `updated_at`)
   - Add appropriate indexes on `(workspace_id, run_at desc)` and `(prompt_id, engine)`.
   - Enable Row Level Security (RLS) policies scoped strictly to workspace members.

2. Refactor API routes and UI data hooks to read/write through Supabase using server-side clients for privileged operations and typed client helpers for user-scoped queries.
   - Keep a one-click "Seed Demo Workspace (100 Prompts)" server action so new users can populate realistic data immediately.

```

### Prompt 3.2 — Secure Middleware Route Guards & RBAC

> **Goal:** Protect workspace data, API routes, and scheduled jobs with authentication and role checks.

```text
Implement enterprise authentication and route protection:

1. Add authentication middleware (`middleware.ts` or equivalent server guard):
   - Unauthenticated users can view only `/login`, `/signup`, and a read-only `/demo` sandbox route.
   - All `/dashboard/*` pages and `/api/aeo/*` endpoints require a verified session token and return `401 Unauthorized` otherwise.

2. Add basic role-based access control (RBAC) for workspaces:
   - `viewer`: read-only access to dashboards, charts, and audit drawers.
   - `editor`: can trigger live prompt runs, add prompts, and toggle schema fix statuses.
   - `admin`: can manage workspace competitors, API settings, and team members.
   - Enforce RBAC checks on the server for every mutating route (never rely solely on hiding UI buttons).

```

### Prompt 3.3 — Responsive Recharts Visualizations & Unified Dark Mode

> **Goal:** Upgrade analytical storytelling with responsive, accessible charts and a persistent light/dark theme system.

```text
Finalize the Tier 3 enterprise UX polish:

1. Add responsive data visualizations using `recharts`:
   - **Share-of-Citation Trend Chart** (`ResponsiveContainer` + `LineChart`): Weekly SoC % over time comparing our brand against each competitor across the selected engine/stage filters.
   - **Competitor Share Breakdown** (`BarChart`): Grouped horizontal bars showing `recommended` vs. `compared` vs. `caveated` counts by brand.
   - **Funnel Stage Coverage Heatmap/Chart** (`BarChart`): Highlights which buyer-intent stages have the lowest brand citation coverage.
   - Include interactive tooltips, empty-state placeholders, and accessible color contrast in both themes.

2. Implement a unified Dark Mode toggle:
   - Support `light`, `dark`, and `system` modes persisted in `localStorage` with zero flash-of-unstyled-content (FOUC).
   - Map all surfaces, hairline borders, badges, code snippet blocks, Recharts gridlines/axes/tooltips, and drawers to semantic CSS variables so every component switches cleanly between Light and Dark mode.

3. Add CSV/JSON export on the Prompt Benchmark Explorer and Citation Audit History views for executive reporting.

```

**Tier 3 Verification Check:** Unauthenticated requests to `/api/aeo/*` return `401`, workspace data persists across refreshes in Supabase/Postgres, Recharts trends reflect historical `mention_logs` rows accurately, and toggling Dark Mode updates every chart, drawer, and table seamlessly.