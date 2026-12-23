import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CONSULTING_TIERS,
  ENHANCEMENTS,
  GLOSSARY_TERMS,
  INTERVIEW_TALKING_POINTS,
  PROMPT_RUNWAY,
  RESUME_BULLETS,
  STAKEHOLDERS,
} from '../../data/aboutContent';
import { TelemetryButton } from '../ui/TelemetryPrimitives';

type AboutSectionId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuation'
  | 'resume'
  | 'prompts'
  | 'enhancements';

const ABOUT_SECTIONS: ReadonlyArray<{
  id: AboutSectionId;
  num: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'problem', num: '1', label: 'Problem & Core Concept', Icon: Compass },
  { id: 'domain', num: '2', label: 'Required Domain Knowledge', Icon: BookOpen },
  { id: 'architecture', num: '3', label: 'Data Flow & Architecture', Icon: Database },
  { id: 'stakeholders', num: '4', label: 'Stakeholders & Personas', Icon: Users },
  { id: 'valuation', num: '5', label: 'Commercial Valuation', Icon: DollarSign },
  { id: 'resume', num: '6', label: 'College & Resume Strategy', Icon: Briefcase },
  { id: 'prompts', num: '7', label: 'AI Vibe-Coding Prompts', Icon: Code2 },
  { id: 'enhancements', num: '8', label: 'Further Enhancements', Icon: Sparkles },
];

interface AboutViewProps {
  onNotify: (title: string, description?: string) => void;
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
  }
}

export function AboutView({ onNotify }: AboutViewProps): React.ReactElement {
  const [activeSection, setActiveSection] = useState<AboutSectionId>('problem');
  const [selectedTierId, setSelectedTierId] = useState<'tier1' | 'tier2' | 'tier3'>('tier1');
  const [expandedPrompt, setExpandedPrompt] = useState<string>('1.1');
  const [expandedQa, setExpandedQa] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [glossaryCategory, setGlossaryCategory] = useState<string>('All');

  const handleCopy = async (key: string, text: string, label: string) => {
    await copyText(text);
    setCopiedKey(key);
    onNotify('Copied to clipboard', label);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const selectedTier =
    CONSULTING_TIERS.find((t) => t.id === selectedTierId) ?? CONSULTING_TIERS[0];

  const categories = ['All', ...Array.from(new Set(GLOSSARY_TERMS.map((g) => g.category)))];
  const visibleTerms =
    glossaryCategory === 'All'
      ? GLOSSARY_TERMS
      : GLOSSARY_TERMS.filter((g) => g.category === glossaryCategory);

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
            Interactive Domain Primer · Architecture · Build Playbook
          </p>
          <h1 className="text-h1 text-text-primary mt-0.5">
            About AEO &amp; AI-Search Brand Visibility Monitor
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-accent-primary/35 bg-accent-primary-muted px-2 py-1 font-mono text-[11px] text-accent-primary">
          <Award className="h-3.5 w-3.5" />
          Self-Contained Learning Guide
        </span>
      </div>

      {/* Two-Column Educational Layout (matching inspiration + Telemetry tokens) */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-4 items-start">
        {/* Left Vertical Section Rail */}
        <nav
          aria-label="About sections"
          className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-1 lg:pb-0 lg:sticky lg:top-0"
        >
          {ABOUT_SECTIONS.map(({ id, num, label, Icon }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSection(id)}
                className={`relative shrink-0 h-9 px-3 rounded-[4px] border flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-accent-primary-muted border-accent-primary text-text-primary'
                    : 'bg-surface border-hairline text-text-secondary hover:bg-surface-elevated hover:border-hairline-hover hover:text-text-primary'
                }`}
              >
                {active ? (
                  <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-accent-primary rounded-r-[2px]" />
                ) : null}
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? 'text-accent-primary' : 'text-text-muted'
                  }`}
                />
                <span className="text-[12px] font-medium whitespace-nowrap lg:truncate">
                  {num}. {label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right Interactive Content Pane */}
        <div className="telemetry-card p-5 space-y-5 min-w-0">
          {activeSection === 'problem' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-hairline">
                <Compass className="h-4 w-4 text-accent-primary shrink-0" />
                <h2 className="text-[16px] font-semibold text-text-primary">
                  The Business Problem: Silent Exclusion in AI Search
                </h2>
              </div>

              <p className="text-[13px] leading-relaxed text-text-secondary">
                For two decades, B2B and B2C marketing teams optimized for deterministic ten-blue-links
                search results where rank position, CTR, and impressions were observable. As buyers
                increasingly ask <strong className="text-text-primary">ChatGPT, Perplexity, Gemini, and Claude</strong>{' '}
                to shortlist vendors, traditional SEO consoles go blind—teams cannot tell whether an AI
                engine recommends their brand, omits them for a rival, or cites outdated pricing and reviews.
              </p>

              {/* Horizontal Problem Flow Diagram */}
              <div className="bg-canvas border border-hairline rounded-[4px] p-4 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                  The Problem Flow
                </p>
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
                  <div className="flex-1 rounded-[4px] border border-signal-critical/35 bg-[#2B0B15]/70 px-3 py-2.5 text-center">
                    <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-signal-critical font-medium">
                      Invisible Exclusion
                    </p>
                    <p className="text-[11px] text-text-secondary mt-1">
                      Rivals win high-intent buyer shortlists while brand traffic looks steady
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-text-muted shrink-0 self-center rotate-90 md:rotate-0" />
                  <div className="flex-1 rounded-[4px] border border-signal-caution/35 bg-[#282107]/70 px-3 py-2.5 text-center">
                    <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-signal-caution font-medium">
                      Narrative Drift
                    </p>
                    <p className="text-[11px] text-text-secondary mt-1">
                      Engines cite stale blog posts or threads, framing the product as legacy
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-text-muted shrink-0 self-center rotate-90 md:rotate-0" />
                  <div className="flex-1 rounded-[4px] border border-accent-secondary/35 bg-[#2A1D06]/70 px-3 py-2.5 text-center">
                    <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-accent-secondary font-medium">
                      Unactionable Telemetry
                    </p>
                    <p className="text-[11px] text-text-secondary mt-1">
                      No operational loop from prompt drop to schema.org / entity fixes
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-canvas/70 border border-hairline rounded-[4px] p-3.5 space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    Old Model · Traditional SEO
                  </p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    Ranked list of blue links. Success = keyword position, impressions, and organic clicks.
                    Tactics centered on H2s, metadata titles, and backlinks.
                  </p>
                </div>
                <div className="bg-accent-primary-muted/40 border border-accent-primary/35 rounded-[4px] p-3.5 space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent-primary">
                    New Model · Answer Engine Optimization (AEO)
                  </p>
                  <p className="text-[13px] text-text-primary leading-relaxed">
                    Synthesized single recommendation. Success = <strong>Share-of-Citation %</strong>,
                    positive positioning role, and verifiable structured data (JSON-LD &amp; <span className="font-mono text-[12px]">sameAs</span>).
                  </p>
                </div>
              </div>

              <p className="text-[13px] leading-relaxed text-text-secondary">
                <strong className="text-text-primary">The Solution:</strong> By running a repeatable
                100-prompt buyer-intent benchmark across funnel stages and pairing every visibility drop
                with an inspectable citation excerpt and copyable JSON-LD remediation patch, marketing
                and engineering teams turn probabilistic AI visibility into an auditable workflow.
              </p>
            </div>
          ) : null}

          {activeSection === 'domain' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-accent-primary shrink-0" />
                  <h2 className="text-[16px] font-semibold text-text-primary">
                    Required Domain Knowledge &amp; Key Concepts
                  </h2>
                </div>
                <div className="flex flex-wrap gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGlossaryCategory(cat)}
                      className={`h-6 px-2 rounded-[2px] border font-mono text-[10px] uppercase tracking-[0.04em] cursor-pointer transition-colors ${
                        glossaryCategory === cat
                          ? 'bg-accent-primary-muted border-accent-primary/50 text-accent-primary'
                          : 'bg-canvas border-hairline text-text-muted hover:text-text-primary'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {visibleTerms.map((item) => (
                  <div
                    key={item.term}
                    className="bg-canvas/70 border border-hairline rounded-[4px] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[13px] font-semibold text-text-primary">{item.term}</h3>
                      <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded-[2px] border border-white/10 bg-surface text-text-muted whitespace-nowrap">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[12px] text-text-secondary leading-relaxed">
                      {item.definition}
                    </p>
                    <p className="font-mono text-[11px] text-accent-primary/90 bg-surface border border-hairline rounded-[2px] px-2 py-1">
                      Ex: {item.example}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-surface-elevated/60 border border-hairline rounded-[4px] p-4 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent-secondary">
                  Pre-Build 5-Question Domain Checklist
                </p>
                <ol className="list-decimal list-inside space-y-1 text-[12px] text-text-secondary">
                  <li><strong className="text-text-primary">Unit of truth:</strong> Single prompt run vs. cohort average across N runs?</li>
                  <li><strong className="text-text-primary">Definition of a win:</strong> Named #1, cited with primary domain, or positive fit framing?</li>
                  <li><strong className="text-text-primary">False-positive rule:</strong> How are homonyms and negative/caveated mentions separated?</li>
                  <li><strong className="text-text-primary">Schema-to-alert mapping:</strong> Which missing JSON-LD field maps to which recommendation?</li>
                  <li><strong className="text-text-primary">Audit trail:</strong> Can a marketer inspect the exact excerpt behind any score change?</li>
                </ol>
              </div>
            </div>
          ) : null}

          {activeSection === 'architecture' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-hairline">
                <Database className="h-4 w-4 text-accent-primary shrink-0" />
                <h2 className="text-[16px] font-semibold text-text-primary">
                  High-Level Data Flow &amp; Architecture
                </h2>
              </div>

              <p className="text-[13px] text-text-secondary leading-relaxed">
                The architecture separates <strong className="text-text-primary">observation</strong>,{' '}
                <strong className="text-text-primary">attribution</strong>, and{' '}
                <strong className="text-text-primary">remediation</strong>—keeping Tier 1 deterministic
                and zero-config so domain math is proven before introducing external LLM APIs or databases.
              </p>

              {/* 4-Layer Pipeline */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                {[
                  {
                    step: 'LAYER 01',
                    title: 'Prompt Cohort',
                    detail: '100 buyer-intent prompts across 5 funnel stages & priority weights',
                    accent: 'border-t-2 border-t-accent-primary',
                  },
                  {
                    step: 'LAYER 02',
                    title: 'Execution & Logs',
                    detail: 'Synthetic fixtures (Tier 1) → LLM API runners (Tier 2) → append-only Postgres (Tier 3)',
                    accent: 'border-t-2 border-t-signal-info',
                  },
                  {
                    step: 'LAYER 03',
                    title: 'Pure Metrics Engine',
                    detail: 'src/lib/metrics.ts computes SoC %, Recommendation Rate, Rival Gap & Lift',
                    accent: 'border-t-2 border-t-accent-secondary',
                  },
                  {
                    step: 'LAYER 04',
                    title: 'Evidence & Fix UI',
                    detail: 'Overview, Benchmark Matrix, Evidence Drawer & copyable JSON-LD patches',
                    accent: 'border-t-2 border-t-signal-positive',
                  },
                ].map((node) => (
                  <div
                    key={node.step}
                    className={`bg-canvas border border-hairline rounded-[4px] p-3 space-y-1.5 ${node.accent}`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                      {node.step}
                    </p>
                    <p className="text-[13px] font-semibold text-text-primary">{node.title}</p>
                    <p className="text-[11px] text-text-secondary leading-snug">{node.detail}</p>
                  </div>
                ))}
              </div>

              {/* Data Provenance Table */}
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                  Data Provenance Matrix (Prototype vs. Enterprise)
                </p>
                <div className="overflow-x-auto border border-hairline rounded-[4px]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-canvas border-b border-hairline font-mono text-[11px] uppercase tracking-[0.05em] text-text-secondary">
                        <th className="py-2 px-3 font-medium">Layer</th>
                        <th className="py-2 px-3 font-medium">Tier 1 Prototype Source</th>
                        <th className="py-2 px-3 font-medium">Production / Enterprise Source</th>
                        <th className="py-2 px-3 font-medium">Key Risk to Teach</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-[12px]">
                      <tr>
                        <td className="py-2 px-3 font-medium text-text-primary whitespace-nowrap">Buyer Prompts</td>
                        <td className="py-2 px-3 text-text-secondary">100-prompt synthetic cohort</td>
                        <td className="py-2 px-3 text-text-secondary">CRM closed-won notes, sales calls, GSC clusters</td>
                        <td className="py-2 px-3 text-accent-secondary">Founder bias in prompt wording</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-medium text-text-primary whitespace-nowrap">Mention Logs</td>
                        <td className="py-2 px-3 text-text-secondary">Deterministic seeded fixtures</td>
                        <td className="py-2 px-3 text-text-secondary">Authorized LLM grounding APIs with source URLs</td>
                        <td className="py-2 px-3 text-accent-secondary">Model non-determinism &amp; ToS limits</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-medium text-text-primary whitespace-nowrap">Competitor Scores</td>
                        <td className="py-2 px-3 text-text-secondary">In-memory peer matrix</td>
                        <td className="py-2 px-3 text-text-secondary">Multi-run sampling + share-of-voice normalization</td>
                        <td className="py-2 px-3 text-accent-secondary">Single-run noise &amp; false volatility</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-medium text-text-primary whitespace-nowrap">Schema &amp; Fixes</td>
                        <td className="py-2 px-3 text-text-secondary">12 sample JSON-LD audit items</td>
                        <td className="py-2 px-3 text-text-secondary">Scheduled crawlers, CI validators, CMS diffs</td>
                        <td className="py-2 px-3 text-accent-secondary">Stale markup or conflicting sameAs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : null}

          {activeSection === 'stakeholders' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-hairline">
                <Users className="h-4 w-4 text-accent-primary shrink-0" />
                <h2 className="text-[16px] font-semibold text-text-primary">
                  Stakeholders, Users &amp; Workflows
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {STAKEHOLDERS.map((person) => (
                  <div
                    key={person.role}
                    className="bg-canvas/70 border border-hairline rounded-[4px] p-3.5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[13px] font-semibold text-text-primary">{person.role}</h3>
                      <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded-[2px] border border-accent-primary/30 bg-accent-primary-muted text-accent-primary whitespace-nowrap">
                        {person.frequency}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-text-muted">
                      Primary view: <span className="text-text-secondary">{person.primaryView}</span>
                    </p>
                    <p className="text-[12px] text-text-secondary leading-relaxed">
                      <strong className="text-text-primary">How they use it:</strong> {person.jobToBeDone}
                    </p>
                    <p className="text-[12px] text-signal-positive leading-snug">
                      Outcome: {person.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeSection === 'valuation' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                <div className="flex items-center gap-2.5">
                  <DollarSign className="h-4 w-4 text-accent-primary shrink-0" />
                  <h2 className="text-[16px] font-semibold text-text-primary">
                    Commercial Valuation (External Agency Estimate)
                  </h2>
                </div>
                <span className="font-mono text-[10px] uppercase text-text-muted">
                  Blended US/EU Agency Rates ($150–$220/hr)
                </span>
              </div>

              <p className="text-[13px] text-text-secondary leading-relaxed">
                Estimated cost and timeline for an external product &amp; engineering consultancy to
                design, build, QA, and deploy each maturity tier from scratch:
              </p>

              {/* Tier Switcher */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {CONSULTING_TIERS.map((tier) => {
                  const active = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`p-3 rounded-[4px] border text-left transition-colors cursor-pointer space-y-1 ${
                        active
                          ? 'bg-accent-primary-muted border-accent-primary'
                          : 'bg-canvas border-hairline hover:bg-surface-elevated hover:border-hairline-hover'
                      }`}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-accent-primary">
                        {tier.timeline}
                      </p>
                      <p className="text-[13px] font-semibold text-text-primary">{tier.label}</p>
                      <p className="font-mono text-[13px] font-semibold text-signal-positive tabular-nums">
                        {tier.costRange}
                      </p>
                    </button>
                  );
                })}
              </div>

              {selectedTier ? (
                <div className="bg-canvas border border-hairline rounded-[4px] overflow-hidden">
                  <div className="p-3.5 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-surface-elevated/40">
                    <div>
                      <h3 className="text-[13px] font-semibold text-text-primary">
                        {selectedTier.label}
                      </h3>
                      <p className="text-[12px] text-text-secondary mt-0.5">{selectedTier.subtitle}</p>
                    </div>
                    <div className="text-right font-mono">
                      <p className="text-[15px] font-semibold text-signal-positive tabular-nums">
                        {selectedTier.costRange}
                      </p>
                      <p className="text-[10px] text-text-muted">{selectedTier.timeline}</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                          <th className="py-2 px-3.5 font-medium">Delivery Phase</th>
                          <th className="py-2 px-3.5 font-medium text-right">Effort</th>
                          <th className="py-2 px-3.5 font-medium text-right">Estimated Fee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] text-[12px]">
                        {selectedTier.breakdown.map((row) => (
                          <tr key={row.phase}>
                            <td className="py-2 px-3.5 text-text-primary">{row.phase}</td>
                            <td className="py-2 px-3.5 font-mono text-text-secondary text-right tabular-nums whitespace-nowrap">
                              {row.hours}
                            </td>
                            <td className="py-2 px-3.5 font-mono text-text-primary text-right tabular-nums whitespace-nowrap">
                              {row.cost}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-3.5 py-2 border-t border-hairline font-mono text-[11px] text-text-muted">
                    Typical Staffing: <span className="text-text-secondary">{selectedTier.team}</span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {activeSection === 'resume' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-hairline">
                <Briefcase className="h-4 w-4 text-accent-primary shrink-0" />
                <h2 className="text-[16px] font-semibold text-text-primary">
                  College Application &amp; Resume Differentiation Strategy
                </h2>
              </div>

              <p className="text-[13px] text-text-secondary leading-relaxed">
                Most student portfolios showcase generic to-do lists or cloned weather apps. Building
                an <strong className="text-text-primary">AEO &amp; AI-Search Brand Visibility Monitor</strong>{' '}
                proves you understand both <strong className="text-text-primary">how modern AI retrieval systems work</strong>{' '}
                and <strong className="text-text-primary">how revenue teams measure ROI</strong>.
              </p>

              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                  Copyable Resume &amp; Essay Bullets
                </p>
                {RESUME_BULLETS.map((bullet, idx) => {
                  const key = `resume-${idx}`;
                  const copied = copiedKey === key;
                  return (
                    <div
                      key={bullet.angle}
                      className="bg-canvas border border-hairline rounded-[4px] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-accent-primary px-1.5 py-0.5 rounded-[2px] border border-accent-primary/35 bg-accent-primary-muted">
                          {bullet.angle}
                        </span>
                        <TelemetryButton
                          onClick={() => void handleCopy(key, bullet.text, bullet.angle)}
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3 text-signal-positive" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </TelemetryButton>
                      </div>
                      <p className="text-[12px] text-text-primary leading-relaxed">{bullet.text}</p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                  Interview Talking Points (Click to Expand)
                </p>
                {INTERVIEW_TALKING_POINTS.map((qa, idx) => {
                  const open = expandedQa === idx;
                  return (
                    <div key={qa.question} className="bg-canvas border border-hairline rounded-[4px]">
                      <button
                        type="button"
                        onClick={() => setExpandedQa(open ? -1 : idx)}
                        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-surface-elevated transition-colors"
                      >
                        <span className="text-[13px] font-medium text-text-primary">{qa.question}</span>
                        {open ? (
                          <ChevronUp className="h-4 w-4 text-text-muted shrink-0" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-text-muted shrink-0" />
                        )}
                      </button>
                      {open ? (
                        <div className="px-3.5 pb-3 pt-1 border-t border-hairline text-[12px] text-text-secondary leading-relaxed">
                          {qa.answer}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {activeSection === 'prompts' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                <div className="flex items-center gap-2.5">
                  <Code2 className="h-4 w-4 text-accent-primary shrink-0" />
                  <h2 className="text-[16px] font-semibold text-text-primary">
                    AI Vibe-Coding Prompt Runway
                  </h2>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-text-muted">
                  Source: instructions/prompts.md · {PROMPT_RUNWAY.length} Prompts
                </span>
              </div>

              <p className="text-[13px] text-text-secondary leading-relaxed">
                Click any prompt block below to review the exact instructions used to build this
                application tier-by-tier, or click the copy icon to run it in your own AI builder.
              </p>

              <div className="space-y-2">
                {PROMPT_RUNWAY.map((item) => {
                  const isOpen = expandedPrompt === item.code;
                  const copyKey = `prompt-${item.code}`;
                  const isCopied = copiedKey === copyKey;
                  const tierColor =
                    item.tier === 'Tier 1'
                      ? 'text-signal-positive border-signal-positive/35 bg-[#07261D]'
                      : item.tier === 'Tier 2'
                        ? 'text-accent-primary border-accent-primary/35 bg-accent-primary-muted'
                        : 'text-accent-secondary border-accent-secondary/35 bg-[#2A1D06]';

                  return (
                    <div
                      key={item.code}
                      className={`rounded-[4px] border overflow-hidden transition-colors ${
                        isOpen ? 'border-accent-primary/50 bg-canvas' : 'border-hairline bg-canvas/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-surface hover:bg-surface-elevated transition-colors">
                        <button
                          type="button"
                          onClick={() => setExpandedPrompt(isOpen ? '' : item.code)}
                          className="flex-1 min-w-0 flex items-center gap-2.5 text-left cursor-pointer"
                        >
                          <span
                            className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-[2px] border shrink-0 tabular-nums ${tierColor}`}
                          >
                            {item.code}
                          </span>
                          <span className="text-[13px] font-medium text-text-primary truncate">
                            {item.title}
                          </span>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleCopy(copyKey, item.prompt, item.title)}
                            title={`Copy ${item.title}`}
                            aria-label={`Copy ${item.title}`}
                            className="h-7 w-7 rounded-[4px] border border-hairline bg-canvas flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 cursor-pointer transition-colors"
                          >
                            {isCopied ? (
                              <Check className="h-3.5 w-3.5 text-signal-positive" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedPrompt(isOpen ? '' : item.code)}
                            aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                            className="h-7 w-7 rounded-[4px] border border-transparent flex items-center justify-center text-text-muted hover:text-text-primary cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {isOpen ? (
                        <div className="p-3.5 space-y-2.5 border-t border-hairline bg-[#04070D]">
                          <p className="text-[12px] text-text-secondary">
                            <strong className="text-text-primary">Goal:</strong> {item.goal}
                          </p>
                          <pre className="p-3 rounded-[2px] bg-canvas border border-hairline font-mono text-[11px] leading-relaxed text-text-primary whitespace-pre-wrap overflow-x-auto max-h-[340px]">
                            {item.prompt}
                          </pre>
                          <p className="font-mono text-[11px] text-signal-positive">
                            Verification check: {item.verification}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {activeSection === 'enhancements' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-hairline">
                <Sparkles className="h-4 w-4 text-accent-primary shrink-0" />
                <h2 className="text-[16px] font-semibold text-text-primary">
                  Further Enhancements &amp; Product Roadmap
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ENHANCEMENTS.map((item) => {
                  const badgeStyle =
                    item.priority === 'Near-Term'
                      ? 'text-signal-positive border-signal-positive/35 bg-[#07261D]'
                      : item.priority === 'Mid-Term'
                        ? 'text-accent-primary border-accent-primary/35 bg-accent-primary-muted'
                        : 'text-accent-secondary border-accent-secondary/35 bg-[#2A1D06]';
                  return (
                    <div
                      key={item.title}
                      className="bg-canvas/70 border border-hairline rounded-[4px] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-[2px] border ${badgeStyle}`}
                        >
                          {item.priority}
                        </span>
                        <span className="font-mono text-[10px] text-text-muted">
                          {item.impact}
                        </span>
                      </div>
                      <h3 className="text-[13px] font-semibold text-text-primary">{item.title}</h3>
                      <p className="text-[12px] text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

