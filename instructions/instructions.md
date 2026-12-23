```markdown
# Project Instructions: AEO & AI-Search Brand Visibility Monitor

You are an AI coding agent building **AEO & AI-Search Brand Visibility Monitor** (Sales & Marketing / Answer Engine Optimization). Follow these rules strictly. Do not bypass approval gates, do not invent unverified APIs or telemetry, and keep all documentation synchronized.

---

## Step 1: Define the Project First (Mandatory Approval Gate)

Before writing any application code, you MUST:

1. Create a file called `project_specs.md` in the repository root.
2. Clearly define:
   - **Inputs**: What the user can provide (100-prompt buyer-intent cohorts, competitor lists, target URLs/HTML/JSON-LD snippets, CSV/JSON imports, filter criteria).
   - **Workflows**: Tier 1 local mock evaluation, Tier 2 server-side LLM prompt execution & schema auditing, Tier 3 persistent multi-tenant monitoring, RBAC, and exports.
   - **Tools & Stack**: React, Vite, strict TypeScript, `pnpm`, Tailwind CSS, Zod, Supabase/Postgres (Tier 3), Recharts (Tier 3), GitHub Pages (`gh-pages`), plus any external/internal integrations explicitly approved.
   - **Expected Outputs**: Share-of-Citation (SoC) metrics, recommendation rates, competitor gap tables, evidence drawers, JSON-LD fix snippets, CSV/JSON exports.
   - **Data Storage**: In-memory fixtures (Tier 1) → server-side cache/ephemeral runs (Tier 2) → append-only Postgres/Supabase tables with RLS (Tier 3).
   - **Deployment Target**: GitHub Pages (`gh-pages` from `dist/`) for static/client builds, plus documented server/database hosting boundaries for Tier 2–3.
   - **Definition of Done**: Explicit acceptance criteria, typecheck/build commands, and verification steps for the active tier.
3. Present `project_specs.md` to the user.
4. **Wait for explicit user approval.** No application code may be written before `project_specs.md` is approved.

---

## Universal Coding Standards

- **Strict TypeScript**: All code must be written in TypeScript. Never use `any`. Define explicit interfaces/types and runtime validators (e.g., Zod) for API payloads, props, state, and LLM JSON outputs.
- **Modularity & Domain Separation**: Keep UI components focused on presentation. Extract metrics calculations (`src/lib/metrics.ts`), schema parsers, and API/persistence calls into dedicated modules and custom hooks. Never hardcode KPI metrics inside UI components.
- **AEO Integrity & Provenance**: Distinguish raw mentions from recommendations (`recommended`, `compared`, `caveated`, `excluded`), preserve source excerpts/domains for auditability, and label synthetic/mock vs. live grounded runs clearly.
- **Environment Security**: Never hardcode API keys, tokens, or secrets. Use `.env` (gitignored) for local development and maintain an up-to-date `.env.example`. Never expose secret keys in client bundles.
- **Incremental Development**: Build one tier at a time. Verify compilation, tests/checks, and UI behavior before adding the next tier's capabilities.
- **Graceful Error Handling**: Implement loading skeletons, React error boundaries, timeout handling, and non-crashing fallback states (including a clear mock/demo fallback when APIs are unconfigured or rate-limited).
- **Package Manager**: **ALWAYS** use `pnpm` (`pnpm create vite`, `pnpm add`, `pnpm run dev`, `pnpm run build`). Never use `npm` or `yarn`.

---

## Deployment Standards (GitHub Pages)

Follow these standards for Vite-based GitHub Pages deployments:

### 1. Environment Configuration
Set `base` in `vite.config.ts` to match the GitHub repository name (including leading and trailing slashes):

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/YOUR-REPOSITORY-NAME/',
  plugins: [react()],
});

```

### 2. Deployment Tooling

Install `gh-pages` as a dev dependency with `pnpm`:

```bash
pnpm add -D gh-pages

```

Add the deployment scripts to `package.json`:

```json
{
  "scripts": {
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}

```

### 3. Launch Workflow (Confirmation Required Every Time)

Before moving **any** code change to GitHub or production, **stop and ask for explicit confirmation first** so local testing can be completed. Once confirmed, follow this 3-step sequence:

1. **Source Sync**: Stage, commit, and push all source code changes to `main`.
2. **Execution**: Run `pnpm run deploy` to build `dist/` and publish to `gh-pages`.
3. **Activation**: Verify in GitHub **Settings > Pages** that the source is set to the `gh-pages` branch.

### 4. Troubleshooting Checklist

* **Clean Build**: Resolve all TypeScript errors, unused imports, and unused variables; `tsc` blocks broken deployments.
* **Asset Errors**: Confirm `base` in `vite.config.ts` matches the exact repository name and trailing slash.
* **SPA / Routing**: Ensure client-side routes and `/demo` fallbacks work cleanly under a subpath.

---

## Living Documentation & GitHub Gate

* **`explainer.md`**: Maintain a living architectural and domain explainer updated alongside major implementation milestones.
* **`Prompts.md`**: Update `Prompts.md` whenever major changes, tier upgrades, or new features are introduced during development.
* **Mandatory Confirmation Gate**: Always ask for explicit user confirmation before pushing changes to GitHub or deploying to production—every single time, with no exceptions.

```

```