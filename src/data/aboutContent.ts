export interface PromptRunwayItem {
  code: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  title: string;
  goal: string;
  verification: string;
  prompt: string;
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
  example: string;
}

export interface ConsultingTier {
  id: 'tier1' | 'tier2' | 'tier3';
  label: string;
  subtitle: string;
  timeline: string;
  costRange: string;
  team: string;
  breakdown: ReadonlyArray<{ phase: string; hours: string; cost: string }>;
}

export const GLOSSARY_TERMS: ReadonlyArray<GlossaryTerm> = [
  {
    term: 'Answer Engine Optimization (AEO)',
    category: 'Core Discipline',
    definition:
      'Optimizing brand entities, authoritative documentation, and structured data so conversational AI engines retrieve and recommend your product in synthesized answers—instead of merely ranking blue links.',
    example: 'Winning primary recommendation slots for "best SOC 2 helpdesk for fintech".',
  },
  {
    term: 'Share-of-Citation (SoC)',
    category: 'KPI Formula',
    definition:
      'Normalized brand visibility across a buyer-intent prompt cohort. Formula: Brand Mentions ÷ Total Category Mentions (brand + all tracked rivals) × 100.',
    example: 'If AcmeCloud has 28 mentions and the total pool has 120 mentions, SoC = 23.3%.',
  },
  {
    term: 'Sentiment Role (Positioning)',
    category: 'Taxonomy',
    definition:
      'Separates raw vanity mentions from true buyer impact using four strict states: recommended, compared, caveated, and excluded.',
    example: '"Users say X is expensive" is caveated, not a positive recommendation.',
  },
  {
    term: 'RAG & Web Grounding',
    category: 'AI Mechanics',
    definition:
      'Retrieval-Augmented Generation fetches live third-party sources, review sites, and official docs before synthesizing an answer—distinct from frozen training-memory priors.',
    example: 'Tracking cited domains separates grounded citations from model hallucinations.',
  },
  {
    term: 'Schema.org JSON-LD',
    category: 'Technical Fix',
    definition:
      'Machine-readable structured markup embedded in <script type="application/ld+json"> tags that helps answer engines disambiguate pricing, features, reviews, and official entity links.',
    example: 'Organization, Product, SoftwareApplication, FAQPage, and sameAs links.',
  },
  {
    term: 'Entity Disambiguation (sameAs)',
    category: 'Knowledge Graph',
    definition:
      'Explicit URL arrays tying your domain to verified third-party profiles (G2, Wikidata, GitHub, LinkedIn, TrustRadius) so LLMs do not conflate your brand with homonyms.',
    example: 'Adding sameAs links on the homepage reduces narrative drift across engines.',
  },
  {
    term: 'Cohort Triage & Narrative Drift',
    category: 'Operations',
    definition:
      'Evaluating a fixed 100-prompt buyer-intent cohort on a repeatable schedule to detect sudden >10% Share-of-Citation drops caused by stale reviews or rival launches.',
    example: 'Isolating "Excluded Only" prompts in the Pricing / ROI stage before pipeline drops.',
  },
  {
    term: 'Data Provenance',
    category: 'Integrity',
    definition:
      'Explicit labeling of whether a citation log is synthetic (local mock fixture), cached (saved API output), or grounded (live authorized retrieval with source URLs).',
    example: 'The MOCK 100 pill prevents students and executives from mistaking demo data for live telemetry.',
  },
];

export const STAKEHOLDERS: ReadonlyArray<{
  role: string;
  frequency: string;
  primaryView: string;
  jobToBeDone: string;
  outcome: string;
}> = [
  {
    role: 'VP of Marketing / CMO',
    frequency: 'Weekly',
    primaryView: 'Overview Dashboard',
    jobToBeDone:
      'Track Share-of-Citation against category leaders and monitor which funnel stages are leaking brand discovery to AI-native competitors.',
    outcome: 'Protects pipeline share before organic search CTR reports reflect silent AI exclusion.',
  },
  {
    role: 'AEO / SEO Strategist',
    frequency: 'Daily',
    primaryView: 'Prompt Benchmark & Evidence Drawer',
    jobToBeDone:
      'Triage excluded and caveated prompts, inspect exact answer excerpts, and identify outdated third-party reviews driving narrative drift.',
    outcome: 'Replaces generic keyword checklists with auditable prompt-to-source evidence.',
  },
  {
    role: 'Web / Technical Marketing Engineer',
    frequency: 'Weekly Sprint',
    primaryView: 'Schema & Fix Queue',
    jobToBeDone:
      'Review impact-vs-effort prioritized JSON-LD gaps, copy validated schema patches directly into page headers, and mark remediations Fixed.',
    outcome: 'Ships high-leverage entity fixes (pricing, FAQPage, sameAs) in minutes instead of weeks.',
  },
  {
    role: 'Product Marketing & Competitive Intel',
    frequency: 'Bi-Weekly',
    primaryView: 'Cohort Triage Rail (Comparison)',
    jobToBeDone:
      'Audit head-to-head comparison prompts ("Brand A vs RivalOne") to see how AI engines frame differentiation, TCO, and security posture.',
    outcome: 'Updates battlecards and comparison pages based on what buyers actually read from LLMs.',
  },
  {
    role: 'Student / Solo Builder',
    frequency: 'During Build',
    primaryView: 'About & Guide (Prompt Runway)',
    jobToBeDone:
      'Learn domain-first product framing, inspect strict TypeScript metrics logic, and reuse the tiered prompt sequence to build a real portfolio app.',
    outcome: 'Turns a generic dashboard idea into credible Sales & Marketing infrastructure.',
  },
];

export const CONSULTING_TIERS: ReadonlyArray<ConsultingTier> = [
  {
    id: 'tier1',
    label: 'Tier 1: MVP Prototype',
    subtitle: 'Zero-config local app, 100-prompt cohort, metrics engine, Evidence Drawer & Schema Queue',
    timeline: '2–3 weeks',
    costRange: '$18,000 – $32,000',
    team: '1 Product Designer · 1 Senior Frontend Eng · 0.5 Domain PM',
    breakdown: [
      { phase: 'Domain discovery, prompt taxonomy & KPI math spec', hours: '24 hrs', cost: '$4,200 – $6,000' },
      { phase: 'Design system tokens & high-density UI architecture', hours: '36 hrs', cost: '$5,400 – $9,000' },
      { phase: 'React/TS implementation, mock cohort & exports', hours: '56 hrs', cost: '$8,400 – $17,000' },
    ],
  },
  {
    id: 'tier2',
    label: 'Tier 2: Live LLM & Schema API',
    subtitle: 'Server-side Gemini/OpenAI runners, SSE batch streaming, URL JSON-LD auditing & fallbacks',
    timeline: '4–6 weeks',
    costRange: '$45,000 – $78,000',
    team: '1 Full-Stack Eng · 1 AI/Backend Eng · 0.5 Designer · 0.5 QA',
    breakdown: [
      { phase: 'Secure API proxy, .env vault & Zod structured outputs', hours: '52 hrs', cost: '$10,400 – $16,500' },
      { phase: 'Concurrency-controlled SSE batch runner + 429 retries', hours: '64 hrs', cost: '$12,800 – $22,000' },
      { phase: 'SSRF-safe HTML crawler, JSON-LD diffing & skeletons', hours: '72 hrs', cost: '$14,400 – $25,500' },
      { phase: 'Eval QA, rate-limit hardening & staging deploy', hours: '36 hrs', cost: '$7,400 – $14,000' },
    ],
  },
  {
    id: 'tier3',
    label: 'Tier 3: Enterprise SaaS Platform',
    subtitle: 'Multi-tenant Postgres/RLS, auth & RBAC, scheduled jobs, Recharts trends & executive exports',
    timeline: '10–14 weeks',
    costRange: '$115,000 – $185,000+',
    team: '2 Full-Stack Eng · 1 Infra/Security Eng · 1 Designer · 1 PM/QA',
    breakdown: [
      { phase: 'Supabase/Postgres schema, append-only logs & RLS policies', hours: '110 hrs', cost: '$24,000 – $38,000' },
      { phase: 'SSO/Auth middleware, workspace RBAC & audit logging', hours: '96 hrs', cost: '$21,000 – $34,000' },
      { phase: 'Scheduled cron runners, Slack alerts & Recharts suite', hours: '140 hrs', cost: '$32,000 – $52,000' },
      { phase: 'Security review, load testing, CI/CD & handover', hours: '110 hrs', cost: '$24,000 – $39,000' },
      { phase: 'Design polish, theme system & executive onboarding', hours: '64 hrs', cost: '$14,000 – $22,000' },
    ],
  },
];

export const RESUME_BULLETS: ReadonlyArray<{ angle: string; text: string }> = [
  {
    angle: 'Software / Full-Stack Engineering',
    text: 'Architected AEO & AI-Search Brand Visibility Monitor in strict TypeScript, React, and Tailwind CSS—implementing a pure Share-of-Citation calculation engine, 4-engine deterministic benchmark (100 prompts / 400 logs), and Zod-validated JSON-LD remediation queue with zero hardcoded KPIs.',
  },
  {
    angle: 'Product Management / Growth Marketing',
    text: 'Defined an Answer Engine Optimization (AEO) telemetry framework separating raw brand mentions from positioning roles (recommended, compared, caveated, excluded) across 5 B2B funnel stages, linking visibility gaps directly to impact-vs-effort structured-data patches.',
  },
  {
    angle: 'College Application / Narrative Angle',
    text: 'As AI assistants replaced traditional search links, I studied how retrieval-augmented generation and schema.org entities shape recommendations—then built an auditable observability tool that turns probabilistic AI answers into concrete technical fixes.',
  },
];

export const INTERVIEW_TALKING_POINTS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'Why not just count raw brand mentions?',
    answer:
      'A negative mention ("Brand X is legacy and expensive") inflates vanity counts while hurting conversion. Classifying each prompt into recommended, compared, caveated, or excluded ties visibility directly to revenue risk.',
  },
  {
    question: 'How did you keep the prototype honest without live API keys?',
    answer:
      'I enforced explicit data provenance labeling (MOCK 100 / synthetic) and separated pure metric math (src/lib/metrics.ts) from the data source so swapping synthetic fixtures for live LLM APIs in Tier 2 changes zero UI logic.',
  },
  {
    question: 'What was your biggest design constraint?',
    answer:
      'Treating it as a calibrated evidence lab rather than a marketing brochure: hairline borders, tabular monospace numerals for every metric, flat elevation, and a one-click Citation Evidence Drawer behind every score.',
  },
];

export const PROMPT_RUNWAY: ReadonlyArray<PromptRunwayItem> = [
  {
    code: '1.1',
    tier: 'Tier 1',
    title: 'Prompt 1.1: Scaffold, Layout, and Local Mock Data',
    goal: 'Establish project structure, strict TypeScript domain types, and a deterministic 100-prompt synthetic benchmark with zero external APIs.',
    verification: 'All 100 prompts render across 5 funnel stages with zero hardcoded KPI numbers.',
    prompt: `Build a zero-config React + TypeScript + Tailwind CSS web app called "AEO & AI-Search Brand Visibility Monitor" (no backend, no API keys required).

1. Create strict TypeScript types in \`src/types/aeo.ts\`:
   - \`FunnelStage\`: 'discovery' | 'comparison' | 'pricing_roi' | 'integration' | 'security_compliance'
   - \`SentimentRole\`: 'recommended' | 'compared' | 'caveated' | 'excluded'
   - \`EngineName\`: 'ChatGPT' | 'Perplexity' | 'Gemini' | 'Claude'
   - \`BuyerPrompt\`: \`{ id, text, stage, persona, priorityWeight }\`
   - \`MentionLog\`: \`{ id, promptId, engine, runDate, brandMentioned, sentimentRole, citedDomains, competitorMentions, excerpt }\`
   - \`SchemaAuditItem\`: \`{ id, pageUrl, schemaType, status, missingField, recommendedFix, impactScore, effortLevel }\`

2. Create a local mock dataset in \`src/data/mockBenchmark.ts\`:
   - Exactly 100 realistic B2B/B2C buyer-intent prompts distributed evenly across the 5 \`FunnelStage\` values.
   - Deterministic \`MentionLog\` entries linking our brand ("AcmeCloud") and 4 competitors ("RivalOne", "BetaStack", "NovaOps", "PulseIQ") across all 4 engines.
   - 12 realistic \`SchemaAuditItem\` records covering \`Organization\`, \`SoftwareApplication\`, \`Product\`, \`FAQPage\`, and \`sameAs\` entity gaps.

3. Create a clean utility in \`src/lib/metrics.ts\` that calculates strictly from in-memory data:
   - Share-of-Citation (SoC) % = brand mentions / total category mentions in the filtered cohort
   - Recommendation Rate % = recommended / total prompts in filtered cohort
   - Average Competitor Gap (our SoC minus top rival SoC)
   - Zero hardcoded KPI numbers in UI components.

4. Build the initial App Shell with a left sidebar navigation and 4 views:
   - Overview Dashboard (KPI cards + competitor SoC bar/comparison table)
   - Prompt Benchmark Explorer (searchable/filterable table of all 100 prompts)
   - Citation Audit Drawer (clicking any prompt opens a slide-over panel showing the exact mock engine excerpt, cited domains, and sentiment badge)
   - Schema & Fix Queue (prioritized list sorted by impactScore vs. effortLevel)`,
  },
  {
    code: '1.2',
    tier: 'Tier 1',
    title: 'Prompt 1.2: Interactive Filtering & Immediate State Changes',
    goal: 'Make every filter, simulation, and remediation action update state immediately in memory.',
    verification: 'Filters recompute KPIs accurately, simulating a run appends a new log, and marking a schema fix Fixed updates Projected SoC Lift.',
    prompt: `Enhance Tier 1 with interactive local state management (no page reloads, no backend):

1. Add global filter controls in the top bar:
   - \`EngineName\` multi-select filter (All, ChatGPT, Perplexity, Gemini, Claude)
   - \`FunnelStage\` dropdown filter
   - Search input filtering prompt text and cited domains
   - Ensure all KPI cards, competitor rankings, and tables recalculate instantly from the filtered subset using \`src/lib/metrics.ts\`.

2. Add a "Simulate Prompt Run" button in the Prompt Benchmark Explorer:
   - Appends a new deterministic mock \`MentionLog\` entry in React state with today's timestamp and immediately updates the prompt's badge and global SoC KPIs.

3. Add status toggles ("Open", "In Review", "Fixed") to each item in the Schema & Fix Queue:
   - When marked "Fixed", recalculate an estimated "Projected SoC Lift" metric in the Overview header and show a toast notification.
   - Add a "Copy JSON-LD Snippet" button on each fix card that copies a valid, formatted JSON-LD code block to the clipboard.`,
  },
  {
    code: '2.1',
    tier: 'Tier 2',
    title: 'Prompt 2.1: Server Environment, Secure .env, and Loading Skeletons',
    goal: 'Introduce server-side routes, environment variable hygiene, and graceful async UI states.',
    verification: 'No secrets leak into client bundles; missing API keys return a clean 503 JSON response with fallback flag.',
    prompt: `Upgrade the app to Tier 2 by adding a server-side API layer (Next.js App Router API routes or Express/Vite proxy server, matching the existing stack):

1. Environment configuration:
   - Create \`.env.example\` with placeholders for:
     - \`GEMINI_API_KEY=\`
     - \`OPENAI_API_KEY=\`
     - \`BRAND_NAME=AcmeCloud\`
     - \`COMPETITOR_LIST=RivalOne,BetaStack,NovaOps,PulseIQ\`
   - Ensure NO API keys are ever imported or exposed in client-side bundles. Validate env vars on the server and return a clear 503 JSON message with a fallback flag when keys are missing.

2. Create loading state skeletons and error boundaries:
   - Build reusable shimmer skeleton components (\`KpiSkeleton\`, \`TableSkeleton\`, \`DrawerSkeleton\`).
   - Add inline error banners with a "Retry" button and a "Use Mock Benchmark" fallback toggle if an external API call times out or hits a rate limit.`,
  },
  {
    code: '2.2',
    tier: 'Tier 2',
    title: 'Prompt 2.2: Live LLM Prompt Runner & Structured JSON-LD Audit',
    goal: 'Replace mock simulation with live Gemini/OpenAI calls that stream progress and return validated structured output.',
    verification: 'Single prompt and batch cohort runs stream Zod-validated structured results without crashing on rate limits.',
    prompt: `Implement live asynchronous LLM integration on the server side:

1. Create \`POST /api/aeo/run-prompt\`:
   - Accepts \`{ promptId, promptText, brandName, competitors, engine }\`.
   - Calls Gemini or OpenAI via server-side SDK using \`.env\` keys.
   - Enforces a strict structured JSON response schema:
     \`{ brandMentioned: boolean, sentimentRole: 'recommended' | 'compared' | 'caveated' | 'excluded', competitorMentions: string[], citedDomains: string[], excerpt: string, reasoning: string }\`.
   - Validates the parsed payload with Zod before returning it to the client.

2. Create \`POST /api/aeo/run-cohort\` with streaming progress (SSE or ReadableStream):
   - Executes a selected batch of prompts (e.g., 5–10 prompts) asynchronously with concurrency control (max 3 in parallel) and exponential backoff on 429 errors.
   - Streams each completed prompt result back to the UI so the dashboard table and KPI cards update live as results arrive.

3. Create \`POST /api/aeo/audit-schema\`:
   - Accepts a target URL or pasted HTML/JSON-LD snippet.
   - Fetches and parses \`<script type="application/ld+json">\` blocks deterministically on the server (with timeout and SSRF protection), then sends the extracted schema summary to the LLM to generate prioritized, valid JSON-LD remediation snippets.`,
  },
  {
    code: '3.1',
    tier: 'Tier 3',
    title: 'Prompt 3.1: Persistent Database Layer (Supabase / Postgres)',
    goal: 'Replace ephemeral state with normalized, multi-tenant Postgres tables and historical snapshots.',
    verification: 'Workspace data persists across refreshes with append-only mention_logs and RLS policies enabled.',
    prompt: `Upgrade the app to Tier 3 persistence using Supabase (PostgreSQL):

1. Create SQL migrations in \`supabase/migrations/001_init_aeo.sql\`:
   - \`workspaces\` (\`id\`, \`name\`, \`brand_name\`, \`competitors_json\`, \`created_at\`)
   - \`buyer_prompts\` (\`id\`, \`workspace_id\`, \`text\`, \`stage\`, \`persona\`, \`priority_weight\`, \`is_active\`)
   - \`mention_logs\` (\`id\`, \`workspace_id\`, \`prompt_id\`, \`engine\`, \`brand_mentioned\`, \`sentiment_role\`, \`competitor_mentions\`, \`cited_domains\`, \`excerpt\`, \`reasoning\`, \`run_at\`) — append-only for historical trend tracking
   - \`schema_audits\` (\`id\`, \`workspace_id\`, \`page_url\`, \`schema_type\`, \`status\`, \`missing_field\`, \`recommended_fix\`, \`impact_score\`, \`effort_level\`, \`updated_at\`)
   - Add appropriate indexes on \`(workspace_id, run_at desc)\` and \`(prompt_id, engine)\`.
   - Enable Row Level Security (RLS) policies scoped strictly to workspace members.

2. Refactor API routes and UI data hooks to read/write through Supabase using server-side clients for privileged operations and typed client helpers for user-scoped queries.
   - Keep a one-click "Seed Demo Workspace (100 Prompts)" server action so new users can populate realistic data immediately.`,
  },
  {
    code: '3.2',
    tier: 'Tier 3',
    title: 'Prompt 3.2: Secure Middleware Route Guards & RBAC',
    goal: 'Protect workspace data, API routes, and scheduled jobs with authentication and role checks.',
    verification: 'Unauthenticated requests to /api/aeo/* return 401; viewer/editor/admin permissions are enforced server-side.',
    prompt: `Implement enterprise authentication and route protection:

1. Add authentication middleware (\`middleware.ts\` or equivalent server guard):
   - Unauthenticated users can view only \`/login\`, \`/signup\`, and a read-only \`/demo\` sandbox route.
   - All \`/dashboard/*\` pages and \`/api/aeo/*\` endpoints require a verified session token and return \`401 Unauthorized\` otherwise.

2. Add basic role-based access control (RBAC) for workspaces:
   - \`viewer\`: read-only access to dashboards, charts, and audit drawers.
   - \`editor\`: can trigger live prompt runs, add prompts, and toggle schema fix statuses.
   - \`admin\`: can manage workspace competitors, API settings, and team members.
   - Enforce RBAC checks on the server for every mutating route (never rely solely on hiding UI buttons).`,
  },
  {
    code: '3.3',
    tier: 'Tier 3',
    title: 'Prompt 3.3: Responsive Recharts Visualizations & Unified Dark Mode',
    goal: 'Upgrade analytical storytelling with responsive, accessible charts and a persistent light/dark theme system.',
    verification: 'Recharts trends reflect historical rows accurately and toggling Dark Mode updates every chart, drawer, and table seamlessly.',
    prompt: `Finalize the Tier 3 enterprise UX polish:

1. Add responsive data visualizations using \`recharts\`:
   - **Share-of-Citation Trend Chart** (\`ResponsiveContainer\` + \`LineChart\`): Weekly SoC % over time comparing our brand against each competitor across the selected engine/stage filters.
   - **Competitor Share Breakdown** (\`BarChart\`): Grouped horizontal bars showing \`recommended\` vs. \`compared\` vs. \`caveated\` counts by brand.
   - **Funnel Stage Coverage Heatmap/Chart** (\`BarChart\`): Highlights which buyer-intent stages have the lowest brand citation coverage.
   - Include interactive tooltips, empty-state placeholders, and accessible color contrast in both themes.

2. Implement a unified Dark Mode toggle:
   - Support \`light\`, \`dark\`, and \`system\` modes persisted in \`localStorage\` with zero flash-of-unstyled-content (FOUC).
   - Map all surfaces, hairline borders, badges, code snippet blocks, Recharts gridlines/axes/tooltips, and drawers to semantic CSS variables so every component switches cleanly between Light and Dark mode.

3. Add CSV/JSON export on the Prompt Benchmark Explorer and Citation Audit History views for executive reporting.`,
  },
];

export const ENHANCEMENTS: ReadonlyArray<{
  priority: 'Near-Term' | 'Mid-Term' | 'Long-Term';
  title: string;
  impact: string;
  description: string;
}> = [
  {
    priority: 'Near-Term',
    title: 'Live Multi-Engine Prompt Execution & SSE Streaming',
    impact: 'Replaces synthetic fixtures',
    description:
      'Connect Gemini, OpenAI, and Perplexity APIs on the server with concurrency control, exponential backoff on 429 limits, and real-time cohort progress streaming.',
  },
  {
    priority: 'Near-Term',
    title: 'Automated URL & HTML JSON-LD Crawler',
    impact: 'Real schema gap detection',
    description:
      'Fetch target pricing, comparison, and security pages server-side (with SSRF protection), parse live <script type="application/ld+json"> blocks, and generate exact patches.',
  },
  {
    priority: 'Mid-Term',
    title: 'Historical Trend Storage & Drift Alerting',
    impact: 'Proactive revenue protection',
    description:
      'Store append-only daily/weekly snapshots in Supabase/Postgres and send Slack/email alerts when Share-of-Citation drops >10% on high-intent pricing or comparison prompts.',
  },
  {
    priority: 'Mid-Term',
    title: 'Interactive Recharts Analytics & Multi-Workspace RBAC',
    impact: 'Enterprise readiness',
    description:
      'Add time-series SoC trend lines, stacked sentiment breakdowns, SSO route guards, and viewer/editor/admin workspace permissions.',
  },
  {
    priority: 'Long-Term',
    title: 'CRM Pipeline Attribution Integration',
    impact: 'Ties AEO directly to revenue',
    description:
      'Join prompt-cohort citation lift with HubSpot/Salesforce self-reported attribution ("How did you hear about us? → ChatGPT/Perplexity") and closed-won deal velocity.',
  },
  {
    priority: 'Long-Term',
    title: 'PR-Based Schema Patch Automation & llms.txt Auditor',
    impact: 'Closes the remediation loop',
    description:
      'Open pull requests directly against docs/marketing Git repositories to update JSON-LD markup and validate emerging llms.txt discovery manifests.',
  },
];

