import type { BuyerPrompt, EngineName, MentionLog, SentimentRole } from '../types/aeo';
import { COMPETITORS, PRIMARY_BRAND } from '../data/mockBenchmark';

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatSignedPp(value: number, decimals = 1): string {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(decimals)} pp`;
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date('2026-12-22T21:00:00Z');
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays <= 30) return `${diffDays}d ago`;
  return date.toISOString().slice(0, 10);
}

export function formatShortTimestamp(isoDate: string): string {
  const date = new Date(isoDate);
  return `${date.toISOString().slice(0, 10)} ${date.toISOString().slice(11, 16)} UTC`;
}

export function buildSimulatedMentionLog(
  prompt: BuyerPrompt,
  engine: EngineName,
  seedCounter: number,
  fixedSchemaCount: number
): MentionLog {
  // Deterministic progression nudged upward when schema items are marked Fixed
  const boost = Math.min(0.3, fixedSchemaCount * 0.04);
  const hash = ((prompt.id.charCodeAt(4) * 31 + seedCounter * 17 + engine.length * 13) % 100) / 100;
  const score = hash + boost;

  let sentimentRole: SentimentRole;
  let brandMentioned = true;
  if (score >= 0.58) {
    sentimentRole = 'recommended';
  } else if (score >= 0.34) {
    sentimentRole = 'compared';
  } else if (score >= 0.16) {
    sentimentRole = 'caveated';
  } else {
    sentimentRole = 'excluded';
    brandMentioned = false;
  }

  const rivals = [
    COMPETITORS[seedCounter % COMPETITORS.length] ?? 'RivalOne',
    COMPETITORS[(seedCounter + 1) % COMPETITORS.length] ?? 'BetaStack',
  ];

  const citedDomains = brandMentioned
    ? [
        prompt.stage === 'pricing_roi' ? 'acmecloud.io/pricing' : 'docs.acmecloud.io',
        'g2.com/categories/cloud-ops',
        'thenewstack.io',
      ]
    : ['rivalone.com/compare', 'g2.com/categories/cloud-ops', 'reddit.com/r/devops'];

  const delta = Number((((score - 0.45) * 28)).toFixed(1));

  return {
    id: `LOG-SIM-${seedCounter}`,
    promptId: prompt.id,
    engine,
    runDate: new Date().toISOString(),
    brandMentioned,
    sentimentRole,
    citedDomains,
    competitorMentions: rivals,
    excerpt:
      sentimentRole === 'recommended'
        ? `${engine} simulated snapshot: "${PRIMARY_BRAND} is recommended first for ${prompt.persona.toLowerCase()} buyers following updated structured entity signals. ${rivals[0]} and ${rivals[1]} appear as secondary alternatives."`
        : sentimentRole === 'compared'
          ? `${engine} simulated snapshot: "${PRIMARY_BRAND} is shortlisted alongside ${rivals[0]} and ${rivals[1]}. Primary citation sources reference official documentation and recent peer reviews."`
          : sentimentRole === 'caveated'
            ? `${engine} simulated snapshot: "${PRIMARY_BRAND} is noted for core capabilities with minor caveats on enterprise pricing transparency. Compare directly with ${rivals[0]}."`
            : `${engine} simulated snapshot: "${rivals[0]} and ${rivals[1]} capture this prompt response. ${PRIMARY_BRAND} lacks verified structured citations matching this query."`,
    provenance: 'synthetic',
    previousSocDelta: delta,
  };
}

export function exportRowsToCsv(
  prompts: BuyerPrompt[],
  latestByPrompt: Map<string, MentionLog[]>
): string {
  const header = [
    'prompt_id',
    'stage',
    'persona',
    'priority_weight',
    'engine',
    'sentiment_role',
    'brand_mentioned',
    'soc_delta_pp',
    'competitors',
    'cited_domains',
    'run_date',
    'provenance',
    'prompt_text',
  ];

  const escape = (val: string | number | boolean): string => {
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines: string[] = [header.join(',')];

  for (const prompt of prompts) {
    const logs = latestByPrompt.get(prompt.id) ?? [];
    for (const log of logs) {
      lines.push(
        [
          prompt.id,
          prompt.stage,
          prompt.persona,
          prompt.priorityWeight,
          log.engine,
          log.sentimentRole,
          log.brandMentioned,
          log.previousSocDelta,
          log.competitorMentions.join('; '),
          log.citedDomains.join('; '),
          log.runDate,
          log.provenance,
          prompt.text,
        ]
          .map(escape)
          .join(',')
      );
    }
  }

  return lines.join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

