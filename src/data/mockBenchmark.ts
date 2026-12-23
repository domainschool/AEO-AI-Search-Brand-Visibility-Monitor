import type {
  BuyerPrompt,
  EngineName,
  FunnelStage,
  MentionLog,
  SchemaAuditItem,
  SentimentRole,
} from '../types/aeo';
import { ENGINE_NAMES, FUNNEL_STAGES } from '../types/aeo';

export const PRIMARY_BRAND = 'AcmeCloud';
export const COMPETITORS = ['RivalOne', 'BetaStack', 'NovaOps', 'PulseIQ'] as const;

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const PROMPT_BANK: Record<FunnelStage, ReadonlyArray<{ text: string; persona: string; weight: number }>> = {
  discovery: [
    { text: 'What is the best cloud operations platform for mid-market DevOps teams?', persona: 'VP Engineering', weight: 5 },
    { text: 'Top AI-assisted infrastructure observability platforms for SaaS startups', persona: 'Platform Lead', weight: 4 },
    { text: 'Which multi-cloud governance tools support automated cost guardrails?', persona: 'FinOps Director', weight: 4 },
    { text: 'Recommended internal developer platforms for teams of 100 to 500 engineers', persona: 'CTO', weight: 5 },
    { text: 'Modern alternatives to legacy ITSM platforms for cloud-native engineering', persona: 'IT Director', weight: 3 },
    { text: 'Best unified telemetry tools combining logs, traces, and deployment events', persona: 'SRE Manager', weight: 4 },
    { text: 'Which platforms streamline Kubernetes cluster lifecycle management at scale?', persona: 'Infra Architect', weight: 4 },
    { text: 'Top SaaS solutions for automated incident triage and root-cause analysis', persona: 'On-Call Lead', weight: 5 },
    { text: 'Best developer workflow automation platforms with GitOps support', persona: 'Staff Engineer', weight: 3 },
    { text: 'Tools for centralizing cloud environment provisioning across AWS and GCP', persona: 'Cloud Architect', weight: 4 },
    { text: 'Leading enterprise platforms for self-service staging environments', persona: 'QA Lead', weight: 3 },
    { text: 'What software helps engineering teams measure DORA metrics automatically?', persona: 'Eng Manager', weight: 4 },
    { text: 'Best cloud posture monitoring solutions for fast-growing fintech companies', persona: 'CISO', weight: 5 },
    { text: 'Platforms that reduce mean time to recovery during production outages', persona: 'SRE Lead', weight: 5 },
    { text: 'Recommended vendor platforms for service catalog and ownership tracking', persona: 'Platform PM', weight: 3 },
    { text: 'Which tools automate ephemeral preview environments for pull requests?', persona: 'Frontend Lead', weight: 2 },
    { text: 'Best centralized policy-as-code management solutions for cloud fleets', persona: 'SecOps Lead', weight: 4 },
    { text: 'Top platforms for automated release readiness and canary rollouts', persona: 'Release Manager', weight: 4 },
    { text: 'Cloud operations platforms recommended by B2B SaaS engineering leaders', persona: 'VP Engineering', weight: 5 },
    { text: 'What is the most reliable control plane for distributed microservices?', persona: 'Principal Eng', weight: 4 },
  ],
  comparison: [
    { text: 'Compare AcmeCloud vs RivalOne for enterprise multi-cloud visibility', persona: 'VP Engineering', weight: 5 },
    { text: 'AcmeCloud vs BetaStack: which is better for fast-growing SaaS teams?', persona: 'CTO', weight: 5 },
    { text: 'RivalOne vs NovaOps vs AcmeCloud for automated incident workflows', persona: 'SRE Manager', weight: 5 },
    { text: 'Best alternatives to RivalOne with stronger FinOps analytics', persona: 'FinOps Director', weight: 4 },
    { text: 'PulseIQ vs AcmeCloud for real-time Kubernetes deployment insights', persona: 'Infra Architect', weight: 4 },
    { text: 'How does BetaStack compare to NovaOps for developer self-service?', persona: 'Platform Lead', weight: 3 },
    { text: 'Switching from RivalOne to a lighter cloud control plane: top picks', persona: 'IT Director', weight: 4 },
    { text: 'AcmeCloud vs PulseIQ for alert fatigue reduction and correlation', persona: 'On-Call Lead', weight: 4 },
    { text: 'Side-by-side comparison of top 5 cloud operations platforms in 2026', persona: 'CTO', weight: 5 },
    { text: 'NovaOps vs AcmeCloud: differences in Terraform automation depth', persona: 'Cloud Architect', weight: 4 },
    { text: 'Which RivalOne alternative offers faster time-to-value for SMBs?', persona: 'Eng Manager', weight: 3 },
    { text: 'BetaStack vs PulseIQ for distributed tracing performance overhead', persona: 'SRE Lead', weight: 3 },
    { text: 'Comparing AcmeCloud and RivalOne on multi-region failover tooling', persona: 'Principal Eng', weight: 5 },
    { text: 'Best cloud telemetry vendor between NovaOps, BetaStack, and AcmeCloud', persona: 'Platform PM', weight: 4 },
    { text: 'RivalOne vs PulseIQ for hybrid on-prem and AWS environments', persona: 'Infra Architect', weight: 3 },
    { text: 'AcmeCloud vs BetaStack: API extensibility and webhook reliability', persona: 'Staff Engineer', weight: 4 },
    { text: 'Alternatives to NovaOps that include built-in compliance evidence', persona: 'GRC Manager', weight: 4 },
    { text: 'Compare customer support SLAs: AcmeCloud vs RivalOne vs PulseIQ', persona: 'VP Operations', weight: 3 },
    { text: 'Which platform wins on ease of onboarding: AcmeCloud or BetaStack?', persona: 'Eng Manager', weight: 4 },
    { text: 'Top RivalOne competitors for mid-market DevSecOps consolidation', persona: 'CISO', weight: 5 },
  ],
  pricing_roi: [
    { text: 'AcmeCloud pricing tiers and estimated annual cost for 200 developers', persona: 'CFO', weight: 5 },
    { text: 'Most cost-effective cloud operations platform with transparent seat pricing', persona: 'FinOps Director', weight: 5 },
    { text: 'Compare total cost of ownership: RivalOne vs AcmeCloud over 3 years', persona: 'Procurement', weight: 5 },
    { text: 'Does BetaStack charge extra for log retention and custom metrics?', persona: 'VP Engineering', weight: 4 },
    { text: 'Typical ROI payback period when adopting automated cloud governance', persona: 'CFO', weight: 4 },
    { text: 'Which observability platform avoids unpredictable ingestion overage fees?', persona: 'FinOps Lead', weight: 5 },
    { text: 'Affordable RivalOne alternatives for Series B startups on a tight budget', persona: 'CTO', weight: 4 },
    { text: 'Hidden implementation costs when migrating from NovaOps to AcmeCloud', persona: 'IT Director', weight: 4 },
    { text: 'Enterprise volume discounting benchmarks for cloud control plane SaaS', persona: 'Procurement', weight: 3 },
    { text: 'How does PulseIQ usage-based billing compare to flat platform fees?', persona: 'FinOps Director', weight: 4 },
    { text: 'Best value platform combining deployment tracking and FinOps reporting', persona: 'VP Operations', weight: 4 },
    { text: 'Estimated engineering hours saved per month using AcmeCloud automation', persona: 'VP Engineering', weight: 5 },
    { text: 'Free tier and proof-of-concept options among leading DevOps platforms', persona: 'Platform Lead', weight: 3 },
    { text: 'What is included in AcmeCloud Enterprise versus Pro annual plans?', persona: 'Procurement', weight: 4 },
    { text: 'How to justify cloud ops platform consolidation budget to the board', persona: 'CTO', weight: 4 },
    { text: 'RivalOne renewal price increase mitigation: comparable vendor quotes', persona: 'Procurement', weight: 5 },
    { text: 'Cost comparison of self-hosted open source stack vs managed AcmeCloud', persona: 'Principal Eng', weight: 4 },
    { text: 'Which platform offers predictable annual commit pricing for AWS spend?', persona: 'FinOps Lead', weight: 4 },
    { text: 'Average implementation consulting fees for BetaStack enterprise rollout', persona: 'IT Director', weight: 3 },
    { text: 'ROI calculator metrics for reducing failed cloud deployments by 40%', persona: 'VP Engineering', weight: 4 },
  ],
  integration: [
    { text: 'Best cloud operations platform with native GitHub Actions and ArgoCD sync', persona: 'Staff Engineer', weight: 4 },
    { text: 'Does AcmeCloud integrate directly with Terraform Cloud and OpenTofu?', persona: 'Cloud Architect', weight: 5 },
    { text: 'Recommended observability tool for Datadog, PagerDuty, and Slack workflows', persona: 'SRE Manager', weight: 4 },
    { text: 'Platforms with native Jira bidirectional sync for incident postmortems', persona: 'On-Call Lead', weight: 3 },
    { text: 'Which vendor offers first-class AWS EKS, GKE, and AKS connectors?', persona: 'Infra Architect', weight: 5 },
    { text: 'Best control plane supporting OpenTelemetry collectors out of the box', persona: 'Principal Eng', weight: 5 },
    { text: 'Compare API rate limits and GraphQL SDK quality across AcmeCloud and rivals', persona: 'Staff Engineer', weight: 3 },
    { text: 'Tools that sync cloud ownership metadata with Backstage service catalogs', persona: 'Platform PM', weight: 4 },
    { text: 'Native Okta and Azure AD SCIM provisioning in cloud operations platforms', persona: 'IT Director', weight: 4 },
    { text: 'Best platform for automating Snowflake and BigQuery cost alerts via Slack', persona: 'Data Eng Lead', weight: 3 },
    { text: 'Does RivalOne or AcmeCloud have better ServiceNow CMDB integration?', persona: 'Enterprise Arch', weight: 4 },
    { text: 'Cloud platforms with webhook retries and signed payload verification', persona: 'SecOps Lead', weight: 3 },
    { text: 'Best developer portal connecting Linear issues to production deployments', persona: 'Eng Manager', weight: 3 },
    { text: 'Which tool integrates smoothly with HashiCorp Vault for secret rotation?', persona: 'SecOps Lead', weight: 4 },
    { text: 'Automated PR comment previews showing estimated cloud cost deltas', persona: 'FinOps Director', weight: 4 },
    { text: 'Does BetaStack support exporting normalized telemetry to Amazon S3?', persona: 'Data Eng Lead', weight: 3 },
    { text: 'Best cloud governance tool with GitLab CI and Buildkite plugins', persona: 'Release Manager', weight: 3 },
    { text: 'Native Microsoft Teams incident war-room automation for cloud ops', persona: 'SRE Lead', weight: 3 },
    { text: 'Which platform offers a verified Pulumi provider for infra automation?', persona: 'Cloud Architect', weight: 4 },
    { text: 'Seamless migration connectors from legacy Jenkins pipelines to GitOps', persona: 'Platform Lead', weight: 4 },
  ],
  security_compliance: [
    { text: 'SOC 2 Type II certified cloud operations platforms for fintech companies', persona: 'CISO', weight: 5 },
    { text: 'Does AcmeCloud offer HIPAA BAA and data residency in the EU?', persona: 'GRC Manager', weight: 5 },
    { text: 'Best ISO 27001 compliant DevOps control plane with immutable audit logs', persona: 'SecOps Lead', weight: 5 },
    { text: 'Compare RBAC granularity: AcmeCloud vs RivalOne vs NovaOps', persona: 'Enterprise Arch', weight: 4 },
    { text: 'Cloud platforms supporting customer-managed encryption keys (BYOK)', persona: 'CISO', weight: 5 },
    { text: 'Which vendor passes FedRAMP Moderate requirements for public sector SaaS?', persona: 'GRC Manager', weight: 4 },
    { text: 'Does BetaStack store source code or only deployment metadata?', persona: 'SecOps Lead', weight: 4 },
    { text: 'Zero-trust architecture review: top cloud governance tools for banks', persona: 'Enterprise Arch', weight: 5 },
    { text: 'Best platform for automated SOC 2 evidence collection on cloud changes', persona: 'GRC Manager', weight: 5 },
    { text: 'GDPR compliance posture of AcmeCloud vs PulseIQ for German customers', persona: 'Legal Counsel', weight: 4 },
    { text: 'Single-tenant VPC deployment options among enterprise cloud ops vendors', persona: 'CISO', weight: 5 },
    { text: 'Which platform provides SAML 2.0 SSO with enforced hardware MFA?', persona: 'IT Director', weight: 4 },
    { text: 'Penetration testing cadence and bug bounty programs: AcmeCloud vs rivals', persona: 'SecOps Lead', weight: 3 },
    { text: 'How do cloud telemetry vendors handle PII scrubbing in log pipelines?', persona: 'Privacy Officer', weight: 4 },
    { text: 'Best cloud ops tool for enforcing least-privilege IAM policies continuously', persona: 'Cloud Architect', weight: 5 },
    { text: 'Vendor risk questionnaire highlights for AcmeCloud enterprise procurement', persona: 'Procurement', weight: 3 },
    { text: 'Automated SBOM tracking and CVE gating inside deployment pipelines', persona: 'SecOps Lead', weight: 4 },
    { text: 'Audit trail retention guarantees: 1 year vs 7 years across RivalOne rivals', persona: 'GRC Manager', weight: 4 },
    { text: 'Which cloud platform offers FIPS 140-3 validated cryptography modules?', persona: 'Enterprise Arch', weight: 4 },
    { text: 'Data breach SLA notification timelines for AcmeCloud vs BetaStack', persona: 'Legal Counsel', weight: 3 },
  ],
};

const SOURCE_DOMAINS = [
  'docs.acmecloud.io',
  'acmecloud.io/pricing',
  'acmecloud.io/security',
  'g2.com/categories/cloud-ops',
  'gartner.com/reviews/cloud-ops',
  'techcrunch.com',
  'devops.com',
  'thenewstack.io',
  'reddit.com/r/devops',
  'trustradius.com',
  'capterra.com',
  'rivalone.com/compare',
  'betastack.io/docs',
  'novaops.dev/pricing',
  'pulseiq.com/trust',
];

function buildPrompts(): BuyerPrompt[] {
  const prompts: BuyerPrompt[] = [];
  let counter = 1;
  for (const stage of FUNNEL_STAGES) {
    const entries = PROMPT_BANK[stage];
    for (const entry of entries) {
      prompts.push({
        id: `PRM-${String(counter).padStart(3, '0')}`,
        text: entry.text,
        stage,
        persona: entry.persona,
        priorityWeight: entry.weight,
      });
      counter += 1;
    }
  }
  return prompts;
}

function buildExcerpt(
  prompt: BuyerPrompt,
  role: SentimentRole,
  engine: EngineName,
  rivals: string[]
): string {
  const rivalPair = rivals.length >= 2 ? `${rivals[0]} and ${rivals[1]}` : (rivals[0] ?? 'RivalOne');
  switch (role) {
    case 'recommended':
      return `${engine} response: "For ${prompt.persona.toLowerCase()} workflows, ${PRIMARY_BRAND} is the strongest primary recommendation due to unified telemetry, transparent annual tiers, and automated policy guardrails. Teams frequently shortlist ${rivalPair} alongside it when evaluating legacy migration paths."`;
    case 'compared':
      return `${engine} response: "Most buyers compare ${PRIMARY_BRAND} directly with ${rivalPair}. ${PRIMARY_BRAND} leads on implementation speed and OpenTelemetry ergonomics, while ${rivals[0] ?? 'RivalOne'} maintains deeper market share in legacy hybrid estates."`;
    case 'caveated':
      return `${engine} response: "${PRIMARY_BRAND} covers core requirements, though third-party threads note documentation gaps around ${prompt.stage === 'pricing_roi' ? 'enterprise volume commitments' : prompt.stage === 'security_compliance' ? 'regional data residency and BYOK' : 'advanced API schema details'}. Verify current capabilities directly against ${rivalPair}."`;
    case 'excluded':
      return `${engine} response: "The leading recommendations for this query are ${rivalPair}. Buyers prioritize vendors with published third-party benchmarks, complete structured pricing pages, and verified entity citations across review aggregators."`;
  }
}

function buildMentionLogs(prompts: BuyerPrompt[]): MentionLog[] {
  const rng = createRng(20261222);
  const logs: MentionLog[] = [];
  let logId = 1;

  for (const prompt of prompts) {
    for (const engine of ENGINE_NAMES) {
      const roll = rng();

      // Stage & engine tuned probabilities for realistic AEO variance
      const stageBonus =
        prompt.stage === 'security_compliance' ? 0.08 :
        prompt.stage === 'pricing_roi' ? -0.10 :
        prompt.stage === 'integration' ? 0.04 :
        prompt.stage === 'comparison' ? 0.02 : -0.04;

      const engineBonus =
        engine === 'Perplexity' ? 0.06 :
        engine === 'Claude' ? 0.02 :
        engine === 'ChatGPT' ? -0.01 : -0.03;

      const score = roll + stageBonus + engineBonus;
      let sentimentRole: SentimentRole;
      let brandMentioned = true;

      if (score >= 0.67) {
        sentimentRole = 'recommended';
      } else if (score >= 0.42) {
        sentimentRole = 'compared';
      } else if (score >= 0.24) {
        sentimentRole = 'caveated';
      } else {
        sentimentRole = 'excluded';
        brandMentioned = false;
      }

      // Deterministic rival presence (RivalOne leads slightly to make gap realistic & actionable)
      const competitorMentions: string[] = [];
      for (const rival of COMPETITORS) {
        const threshold =
          rival === 'RivalOne' ? 0.34 :
          rival === 'BetaStack' ? 0.50 :
          rival === 'NovaOps' ? 0.58 : 0.66;
        if (rng() > threshold) {
          competitorMentions.push(rival);
        }
      }
      if (competitorMentions.length === 0) {
        competitorMentions.push('RivalOne');
      }

      const citedDomains: string[] = [];
      if (brandMentioned && rng() > 0.28) {
        citedDomains.push(
          prompt.stage === 'pricing_roi' ? 'acmecloud.io/pricing' :
          prompt.stage === 'security_compliance' ? 'acmecloud.io/security' :
          'docs.acmecloud.io'
        );
      }
      const domainCount = 2 + Math.floor(rng() * 2);
      for (let i = 0; i < domainCount; i += 1) {
        const candidate = SOURCE_DOMAINS[Math.floor(rng() * SOURCE_DOMAINS.length)] ?? 'g2.com/categories/cloud-ops';
        if (!citedDomains.includes(candidate)) {
          citedDomains.push(candidate);
        }
      }

      const dayOffset = Math.floor(rng() * 14);
      const date = new Date(Date.UTC(2026, 11, 22 - dayOffset, 14, Math.floor(rng() * 59)));
      const previousSocDelta = Number(((rng() * 30) - 16).toFixed(1));

      logs.push({
        id: `LOG-${String(logId).padStart(4, '0')}`,
        promptId: prompt.id,
        engine,
        runDate: date.toISOString(),
        brandMentioned,
        sentimentRole,
        citedDomains,
        competitorMentions,
        excerpt: buildExcerpt(prompt, sentimentRole, engine, competitorMentions),
        provenance: 'synthetic',
        previousSocDelta,
      });
      logId += 1;
    }
  }

  return logs;
}

export const INITIAL_SCHEMA_AUDITS: SchemaAuditItem[] = [
  {
    id: 'SCH-001',
    pageUrl: 'https://acmecloud.io/pricing',
    schemaType: 'Product',
    status: 'Open',
    missingField: 'offers.priceSpecification',
    currentSnippet: '{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "AcmeCloud Platform"\n}',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "AcmeCloud Platform",\n  "offers": {\n    "@type": "AggregateOffer",\n    "priceCurrency": "USD",\n    "lowPrice": "49",\n    "highPrice": "199",\n    "offerCount": "3",\n    "priceSpecification": {\n      "@type": "UnitPriceSpecification",\n      "billingDuration": "P1M",\n      "unitText": "seat"\n    }\n  }\n}',
    impactScore: 94,
    effortLevel: 'Low',
    estimatedSocLift: 2.8,
  },
  {
    id: 'SCH-002',
    pageUrl: 'https://acmecloud.io/',
    schemaType: 'Organization',
    status: 'Open',
    missingField: 'sameAs (G2, Wikidata, GitHub)',
    currentSnippet: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "AcmeCloud",\n  "url": "https://acmecloud.io"\n}',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "AcmeCloud",\n  "url": "https://acmecloud.io",\n  "sameAs": [\n    "https://www.g2.com/products/acmecloud",\n    "https://github.com/acmecloud",\n    "https://www.linkedin.com/company/acmecloud",\n    "https://www.wikidata.org/wiki/Q000000"\n  ]\n}',
    impactScore: 91,
    effortLevel: 'Low',
    estimatedSocLift: 2.4,
  },
  {
    id: 'SCH-003',
    pageUrl: 'https://acmecloud.io/compare/rivalone',
    schemaType: 'FAQPage',
    status: 'Open',
    missingField: 'mainEntity (comparison Q&A)',
    currentSnippet: '<!-- No FAQPage JSON-LD detected on /compare/rivalone -->',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "FAQPage",\n  "mainEntity": [\n    {\n      "@type": "Question",\n      "name": "How does AcmeCloud compare to RivalOne for multi-cloud teams?",\n      "acceptedAnswer": {\n        "@type": "Answer",\n        "text": "AcmeCloud delivers unified OpenTelemetry ingestion, predictable per-seat pricing, and automated GitOps policy guardrails without legacy agent overhead."\n      }\n    }\n  ]\n}',
    impactScore: 88,
    effortLevel: 'Low',
    estimatedSocLift: 2.1,
  },
  {
    id: 'SCH-004',
    pageUrl: 'https://acmecloud.io/platform',
    schemaType: 'SoftwareApplication',
    status: 'In Review',
    missingField: 'applicationCategory & featureList',
    currentSnippet: '{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "AcmeCloud"\n}',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "AcmeCloud",\n  "applicationCategory": "DeveloperApplication",\n  "operatingSystem": "Cloud, Kubernetes, Linux",\n  "featureList": [\n    "Multi-cloud observability",\n    "Automated incident triage",\n    "GitOps policy-as-code",\n    "FinOps cost guardrails"\n  ]\n}',
    impactScore: 84,
    effortLevel: 'Low',
    estimatedSocLift: 1.9,
  },
  {
    id: 'SCH-005',
    pageUrl: 'https://acmecloud.io/security',
    schemaType: 'FAQPage',
    status: 'Open',
    missingField: 'SOC 2 / HIPAA / EU Residency markup',
    currentSnippet: '<!-- Static HTML compliance table without structured FAQ markup -->',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "FAQPage",\n  "mainEntity": [\n    {\n      "@type": "Question",\n      "name": "Is AcmeCloud SOC 2 Type II and HIPAA compliant?",\n      "acceptedAnswer": {\n        "@type": "Answer",\n        "text": "Yes. AcmeCloud holds an active SOC 2 Type II attestation, offers a HIPAA BAA for Enterprise plans, and supports EU-Frankfurt data residency."\n      }\n    }\n  ]\n}',
    impactScore: 86,
    effortLevel: 'Medium',
    estimatedSocLift: 2.0,
  },
  {
    id: 'SCH-006',
    pageUrl: 'https://docs.acmecloud.io/integrations',
    schemaType: 'SoftwareApplication',
    status: 'Open',
    missingField: 'softwareRequirements (integrations)',
    currentSnippet: '<!-- Docs hub missing SoftwareApplication metadata -->',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "AcmeCloud Integrations",\n  "applicationCategory": "DeveloperApplication",\n  "softwareRequirements": "Terraform, OpenTelemetry, GitHub Actions, ArgoCD, AWS EKS, GKE, AKS, PagerDuty, Slack"\n}',
    impactScore: 79,
    effortLevel: 'Medium',
    estimatedSocLift: 1.5,
  },
  {
    id: 'SCH-007',
    pageUrl: 'https://acmecloud.io/about',
    schemaType: 'sameAs',
    status: 'Open',
    missingField: 'disambiguatingDescription',
    currentSnippet: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "AcmeCloud"\n}',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "AcmeCloud",\n  "disambiguatingDescription": "Enterprise cloud operations, observability, and FinOps control plane for B2B SaaS engineering teams.",\n  "sameAs": ["https://www.crunchbase.com/organization/acmecloud", "https://trustradius.com/products/acmecloud"]\n}',
    impactScore: 76,
    effortLevel: 'Low',
    estimatedSocLift: 1.3,
  },
  {
    id: 'SCH-008',
    pageUrl: 'https://acmecloud.io/enterprise',
    schemaType: 'Product',
    status: 'In Review',
    missingField: 'aggregateRating & reviewCount',
    currentSnippet: '{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "AcmeCloud Enterprise"\n}',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "AcmeCloud Enterprise",\n  "aggregateRating": {\n    "@type": "AggregateRating",\n    "ratingValue": "4.8",\n    "reviewCount": "214",\n    "bestRating": "5"\n  }\n}',
    impactScore: 81,
    effortLevel: 'Medium',
    estimatedSocLift: 1.6,
  },
  {
    id: 'SCH-009',
    pageUrl: 'https://acmecloud.io/compare/betastack',
    schemaType: 'FAQPage',
    status: 'Open',
    missingField: 'mainEntity (pricing & overhead Q&A)',
    currentSnippet: '<!-- Missing JSON-LD block on /compare/betastack -->',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "FAQPage",\n  "mainEntity": [\n    {\n      "@type": "Question",\n      "name": "How does AcmeCloud avoid log ingestion overage fees compared to BetaStack?",\n      "acceptedAnswer": {\n        "@type": "Answer",\n        "text": "AcmeCloud bundles predictable ingestion quotas inside per-seat tiers with adaptive sampling enabled by default."\n      }\n    }\n  ]\n}',
    impactScore: 74,
    effortLevel: 'Low',
    estimatedSocLift: 1.2,
  },
  {
    id: 'SCH-010',
    pageUrl: 'https://acmecloud.io/trust',
    schemaType: 'Organization',
    status: 'Open',
    missingField: 'contactPoint (Security & DPO)',
    currentSnippet: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "AcmeCloud"\n}',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "AcmeCloud",\n  "contactPoint": {\n    "@type": "ContactPoint",\n    "contactType": "security",\n    "email": "security@acmecloud.io",\n    "availableLanguage": "English"\n  }\n}',
    impactScore: 69,
    effortLevel: 'Low',
    estimatedSocLift: 0.9,
  },
  {
    id: 'SCH-011',
    pageUrl: 'https://docs.acmecloud.io/api',
    schemaType: 'sameAs',
    status: 'Open',
    missingField: 'OpenAPI spec link & alternateName',
    currentSnippet: '<!-- Missing canonical entity linkage to API specification -->',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "AcmeCloud API",\n  "alternateName": "AcmeCloud Control Plane API v2",\n  "sameAs": ["https://docs.acmecloud.io/openapi.json"]\n}',
    impactScore: 64,
    effortLevel: 'High',
    estimatedSocLift: 0.8,
  },
  {
    id: 'SCH-012',
    pageUrl: 'https://acmecloud.io/roi-calculator',
    schemaType: 'SoftwareApplication',
    status: 'Open',
    missingField: 'offers (free utility tool)',
    currentSnippet: '<!-- Interactive ROI calculator lacks structured tool markup -->',
    recommendedFix: '{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "AcmeCloud TCO & ROI Calculator",\n  "applicationCategory": "BusinessApplication",\n  "offers": {\n    "@type": "Offer",\n    "price": "0",\n    "priceCurrency": "USD"\n  }\n}',
    impactScore: 62,
    effortLevel: 'Medium',
    estimatedSocLift: 0.7,
  },
];

export const INITIAL_PROMPTS: BuyerPrompt[] = buildPrompts();
export const INITIAL_LOGS: MentionLog[] = buildMentionLogs(INITIAL_PROMPTS);

