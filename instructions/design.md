```markdown
# Design System Specification: AEO & AI-Search Brand Visibility Monitor

Version: 1.0  
Product Stream: Sales & Marketing / Answer Engine Optimization (AEO)  
Target Stack: React, Vite, Strict TypeScript, Tailwind CSS, Recharts (Tier 3)

---

## 1. Design Concept & Philosophy

### Core Metaphor: "Telemetry Observatory"
The interface is grounded in the metaphor of a **Telemetry Observatory**—a calibrated instrument deck built to inspect probabilistic AI answer engines with the rigor of an evidence lab. Unlike generic SaaS marketing dashboards bloated with hero banners, gradients, and soft drop shadows, this system treats citations, schema diffs, and share-of-voice shifts as auditable signals.

### Balancing the Reference Direction
The requested dark, high-density, hairline-bordered aesthetic fits technical operators well, with two deliberate refinements for Sales & Marketing decision-makers:
1. **Calibrated Contrast & Readability:** Pair a deep slate-obsidian canvas (`#060911`) with crisp tabular hierarchy so marketers can scan 100 buyer-intent prompts and competitor deltas without eye strain.
2. **Restrained Signal Discipline:** Reserve high-chroma accents strictly for active focus rings, live run indicators, and verified evidence deltas—never decorative chrome.

### UX Principles
1. **Evidence Before Opinion:** Every Share-of-Citation (SoC) percentage or sentiment badge must remain one click away from its raw prompt excerpt, engine snapshot, and cited domains.
2. **Cohort-First Scannability:** Surface deltas across funnel stages and engines before raw row-level dumps; keep dense tables filterable by signal role (`recommended`, `compared`, `caveated`, `excluded`).
3. **Actionable Remediation Loops:** Pair every visibility gap directly with a copyable JSON-LD or entity-grounding fix and an estimated impact/effort indicator.

---

## 2. Color System & Semantic Tokens

### Surface & Backgrounds
| Token | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#060911` | `hsl(222, 47%, 4%)` | Base application canvas (matches slate-950 telemetry depth) |
| `--bg-surface` | `#0D1320` | `hsl(221, 42%, 9%)` | Primary panel, card, and table container surface |
| `--bg-surface-elevated` | `#131B2E` | `hsl(222, 41%, 13%)` | Active rows, hover bands, sticky headers, inspector cards |
| `--bg-overlay` | `#04070D` | `hsl(220, 53%, 3%)` | Modal/drawer backdrop scrim (at 72% opacity) |

### Brand Primary & Secondary
| Token | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--accent-primary` | `#38BDF8` | `hsl(199, 89%, 60%)` | Electric telemetry blue: active nav indicators, focus rings, primary brand series |
| `--accent-secondary` | `#F59E0B` | `hsl(38, 92%, 50%)` | Calibrated amber: secondary rival benchmark series, pending audit flags, queued runs |
| `--accent-primary-muted` | `#0C2A3E` | `hsl(203, 68%, 15%)` | Subtle tinted fill for selected pills and active filter chips |

### Semantic Signals (Domain-Tailored)
| Token | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--signal-positive` | `#10B981` | `hsl(160, 84%, 39%)` | Verified `recommended` status, positive SoC lift, valid JSON-LD |
| `--signal-caution` | `#EAB308` | `hsl(48, 96%, 53%)` | `caveated` positioning, stale schema warnings, partial coverage |
| `--signal-critical` | `#F43F5E` | `hsl(350, 89%, 60%)` | `excluded` on high-intent cohort, missing/invalid schema, failed run |
| `--signal-info` | `#60A5FA` | `hsl(213, 94%, 68%)` | `compared` neutral mentions, cached/synthetic benchmark indicators |

### Text Hierarchy
| Token | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--text-primary` | `#F1F5F9` | `hsl(210, 40%, 96%)` | Headings, primary metrics, active labels |
| `--text-secondary` | `#94A3B8` | `hsl(215, 20%, 65%)` | Descriptions, column headers, domain URLs |
| `--text-muted` | `#64748B` | `hsl(215, 16%, 47%)` | Timestamps, IDs, helper captions, disabled text |
| `--text-inverse` | `#060911` | `hsl(222, 47%, 4%)` | Text inside high-contrast primary action pills |

### Contrast & Accessibility Rationale
- `--text-primary` (`#F1F5F9`) on `--bg-canvas` (`#060911`) and `--bg-surface` (`#0D1320`) exceeds **WCAG AAA** (7:1+) for crisp body and numeric legibility.
- `--text-secondary` (`#94A3B8`) maintains **WCAG AA+** contrast on card and table surfaces.
- Interactive focus states always combine a `1px` `--accent-primary` border with a `2px` outer offset ring (`rgba(56, 189, 248, 0.35)`) for keyboard navigation clarity.
- Semantic status badges pair text/icon labels with color so color-vision-deficient users never rely on hue alone.

---

## 3. Typography & Scale

### Font Families
- **Interface Sans:** `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif` — UI chrome, navigation, prompt text, editorial explanations.
- **Technical Monospace:** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — SoC percentages, deltas, prompt IDs, engine tags, JSON-LD snippets, schema paths. Use `font-variant-numeric: tabular-nums` on all numeric readouts.

### Type Scale Hierarchy
| Role | Font | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display / KPI Hero | Monospace | `28px` (`1.75rem`) | `600` | `1.15` | `-0.03em` |
| H1 (View Title) | Sans | `20px` (`1.25rem`) | `600` | `1.3` | `-0.02em` |
| H2 (Section Header) | Sans | `15px` (`0.9375rem`) | `600` | `1.35` | `-0.01em` |
| H3 (Card / Drawer Title) | Sans | `13px` (`0.8125rem`) | `600` | `1.4` | `0em` |
| Body / Table Cell | Sans | `13px` (`0.8125rem`) | `400` | `1.45` | `0em` |
| Code / Telemetry Meta | Monospace | `12px` (`0.75rem`) | `500` | `1.4` | `0em` |
| Caption / Micro-Label | Monospace | `11px` (`0.6875rem`) | `500` | `1.3` | `0.06em` (uppercase) |

---

## 4. Spatial System & Elevation

### Grid & Base Unit
- **Base Unit:** `4px` spacing quantum (`space-1` = 4px, `space-2` = 8px, `space-3` = 12px, `space-4` = 16px, `space-6` = 24px).
- **Layout Grid:** 12-column responsive CSS grid on desktop (`gap-3` / `12px` default for dense telemetry panes; `gap-4` / `16px` for chart sections).

### Component Spacing & Padding
- **KPI / Metric Tiles:** `p-3` (`12px`) internal padding, `gap-1.5` (`6px`) vertical stack.
- **Dense Data Rows:** `py-2 px-3` (`8px` vertical, `12px` horizontal), `min-h-[40px]`.
- **Action Buttons & Filter Chips:** `h-7 px-2.5` (`28px` height) for toolbar controls; `h-8 px-3` (`32px` height) for primary actions.
- **Inspector / Evidence Drawer:** `w-[440px]` max-width on desktop, `p-4` (`16px`) section spacing.

### Elevation & Depth
- **Border Radii:** Strict micro-radius scale — `2px` (`rounded-[2px]`) for chips, badges, and code blocks; `4px` (`rounded-[4px]`) for cards, inputs, drawers, and buttons. No pill-heavy marketing buttons or `rounded-xl`/`rounded-2xl` containers.
- **Strokes:** Hairline borders everywhere — `1px solid rgba(255, 255, 255, 0.10)` default, `1px solid rgba(255, 255, 255, 0.18)` on hover, `1px solid #38BDF8` on active/focused selection.
- **Shadows:** Flat-first hierarchy (`shadow-none` on cards and tables). Reserve a single crisp drawer shadow (`0 16px 32px rgba(0, 0, 0, 0.55)`) for floating slide-over panels.

---

## 5. Signature UI Components

### 1. Cohort Triage Rail (Prompt & Signal Selector)
- **Anatomical Layout:** Fixed-width vertical strip (`240px–260px`) divided by `1px` hairlines into funnel stage counters (`discovery`, `comparison`, `pricing_roi`, `integration`, `security_compliance`) and quick anomaly toggles (e.g., `Excluded Only`, `Drift > 10%`).
- **States:**
  - *Default:* Muted text, hairline divider, tabular count on right.
  - *Hover:* `--bg-surface-elevated` fill.
  - *Active:* `--accent-primary-muted` fill, `2px` left `--accent-primary` bar, crisp `--text-primary` label.
  - *Disabled:* `40%` opacity, `cursor-not-allowed`, no hover shift.
- **Workflow Value:** Cuts triage time across 100 buyer-intent prompts by isolating high-risk exclusions before opening the main table.

### 2. Citation Evidence Drawer (Slide-Over Provenance Inspector)
- **Anatomical Layout:** Header (Prompt ID, Engine badge, Run timestamp, Close button) → Summary strip (Sentiment role, Share-of-Citation delta, Competitor overlap count) → Highlighted excerpt box (monospace/sans hybrid with inline domain chips) → Cited Domains list with provenance tag (`grounded` / `cached` / `synthetic`).
- **States:**
  - *Default:* Collapsed off-canvas.
  - *Hover (on source pills):* Border brightens to `rgba(255, 255, 255, 0.25)`.
  - *Active (selected prompt):* Docked right pane with `1px solid rgba(56, 189, 248, 0.45)` leading edge.
  - *Disabled (no log for engine):* Explicit empty state with one-click "Run Prompt" action.
- **Workflow Value:** Eliminates blind trust in AI visibility metrics by exposing exact citations and framing in context.

### 3. Schema Diff & Remediation Card
- **Anatomical Layout:** Top row (Page URL, Schema type like `SoftwareApplication`, Impact/Effort tag) → Middle row (Missing property & current vs. recommended JSON-LD diff) → Footer (Status selector: `Open` / `In Review` / `Fixed`, Projected SoC lift tag, Copy JSON-LD action).
- **States:**
  - *Default:* `--bg-surface` with `1px solid rgba(255, 255, 255, 0.10)`.
  - *Hover:* Border shifts to `rgba(255, 255, 255, 0.20)`.
  - *Active (Fixed / Selected):* `--signal-positive` left accent stripe (`2px`) and confirmed state badge.
  - *Disabled (Action in progress):* Pulsing hairline skeleton on diff preview; copy button locked until validation passes.
- **Workflow Value:** Bridges technical SEO/AEO engineering and marketing prioritization inside one actionable card.

---

## 6. Layout Architecture & Screen Flow Blueprint

### Main Shell Structure
- **Top Utility Bar (`48px` height):** Workspace/brand switcher, active data-mode badge (`MOCK 100` / `LIVE ENV` / `DB SYNC`), global search, engine multi-select, Theme toggle (Tier 3), and primary "Run Cohort" trigger.
- **Left Navigation Rail (`56px` collapsed / `200px` expanded):** Overview, Prompt Benchmark, Schema & Fix Queue, Exports/Settings.
- **Primary Workspace:** Split-pane grid combining the **Cohort Triage Rail**, main **Telemetry Canvas**, and collapsible **Citation Evidence Drawer**.

### Key Screen Walkthrough (Primary Workflow)
1. **Top KPI Strip (4 equal hairline tiles):** Share-of-Citation %, Recommendation Rate %, Top Competitor Gap, Projected Schema Lift—all rendered with tabular monospace figures.
2. **Analytics Band (Tier 1–2 tables/bars; Tier 3 Recharts):** Side-by-side SoC Trend LineChart and Funnel Coverage BarChart synchronized to active engine/stage filters.
3. **Interactive Prompt Matrix:** Filterable rows showing prompt text, stage chip, sentiment badge, rival count, and last-run timestamp.
4. **Triage & Fix Loop:** Clicking a row opens the Citation Evidence Drawer; switching to Schema & Fix Queue lets the user copy a JSON-LD patch and mark it `Fixed` to watch projected lift update immediately.

---

## 7. Strict Design Rules (No Default Shadcn)

- **Do NOT use default Shadcn/UI styling, themes, radii, or component presets.** Do not import unstyled/default `rounded-xl` card wrappers, heavy drop shadows, or generic neutral-gray button defaults.
- **Enforce tokens strictly:** Every container uses the defined surface tokens, `1px` hairline borders (`border-white/10` equivalents in dark mode), micro-radii (`2px`–`4px`), tight telemetry padding, and tabular monospace for all metrics and identifiers.
- **Focus & State Fidelity:** Never rely on browser-default outlines or unlabeled color dots for status; always pair semantic indicators with explicit text labels and accessible contrast.

```