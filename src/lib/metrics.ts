import type {
  BrandMetricsRow,
  BuyerPrompt,
  CohortMetrics,
  FunnelCoverageRow,
  MentionLog,
  SchemaAuditItem,
  SentimentRole,
  TriageFilters,
} from '../types/aeo';
import { FUNNEL_STAGES, STAGE_LABELS } from '../types/aeo';
import { COMPETITORS, PRIMARY_BRAND } from '../data/mockBenchmark';

export function getLatestLogsByPrompt(
  logs: MentionLog[],
  filters: Pick<TriageFilters, 'selectedEngines'>
): Map<string, MentionLog[]> {
  const allowedEngines =
    filters.selectedEngines.length > 0 ? new Set(filters.selectedEngines) : null;
  const grouped = new Map<string, MentionLog[]>();

  for (const log of logs) {
    if (allowedEngines && !allowedEngines.has(log.engine)) continue;
    const key = `${log.promptId}::${log.engine}`;
    const existing = grouped.get(key);
    if (!existing) {
      grouped.set(key, [log]);
    } else if (log.runDate >= (existing[0]?.runDate ?? '')) {
      grouped.set(key, [log]);
    }
  }

  const byPrompt = new Map<string, MentionLog[]>();
  for (const entries of grouped.values()) {
    const latest = entries[0];
    if (!latest) continue;
    const list = byPrompt.get(latest.promptId);
    if (list) {
      list.push(latest);
    } else {
      byPrompt.set(latest.promptId, [latest]);
    }
  }

  return byPrompt;
}

export function getPrimaryLogForPrompt(promptLogs: MentionLog[]): MentionLog | undefined {
  if (promptLogs.length === 0) return undefined;
  return [...promptLogs].sort((a, b) => b.runDate.localeCompare(a.runDate))[0];
}

export function filterPromptsAndLogs(
  prompts: BuyerPrompt[],
  logs: MentionLog[],
  filters: TriageFilters
): { filteredPrompts: BuyerPrompt[]; filteredLogs: MentionLog[]; latestByPrompt: Map<string, MentionLog[]> } {
  const latestByPrompt = getLatestLogsByPrompt(logs, {
    selectedEngines: filters.selectedEngines,
  });
  const q = filters.searchQuery.trim().toLowerCase();

  const filteredPrompts = prompts.filter((prompt) => {
    if (filters.selectedStage !== 'all' && prompt.stage !== filters.selectedStage) {
      return false;
    }

    const promptLogs = latestByPrompt.get(prompt.id) ?? [];
    if (promptLogs.length === 0) return false;

    const latest = getPrimaryLogForPrompt(promptLogs);

    if (filters.selectedSentiment !== 'all') {
      const hasRole = promptLogs.some((l) => l.sentimentRole === filters.selectedSentiment);
      if (!hasRole) return false;
    }

    if (filters.excludedOnly) {
      const hasExclusion = promptLogs.some((l) => l.sentimentRole === 'excluded');
      if (!hasExclusion) return false;
    }

    if (filters.highDriftOnly) {
      const hasHighDrift = promptLogs.some((l) => Math.abs(l.previousSocDelta) > 10);
      if (!hasHighDrift) return false;
    }

    if (q.length > 0) {
      const matchesPrompt =
        prompt.text.toLowerCase().includes(q) ||
        prompt.id.toLowerCase().includes(q) ||
        prompt.persona.toLowerCase().includes(q);
      const matchesDomains = promptLogs.some((l) =>
        l.citedDomains.some((d) => d.toLowerCase().includes(q))
      );
      const matchesExcerpt = latest ? latest.excerpt.toLowerCase().includes(q) : false;
      if (!matchesPrompt && !matchesDomains && !matchesExcerpt) {
        return false;
      }
    }

    return true;
  });

  const allowedPromptIds = new Set(filteredPrompts.map((p) => p.id));
  const filteredLogs: MentionLog[] = [];
  for (const [promptId, promptLogs] of latestByPrompt.entries()) {
    if (!allowedPromptIds.has(promptId)) continue;
    for (const log of promptLogs) {
      filteredLogs.push(log);
    }
  }

  return { filteredPrompts, filteredLogs, latestByPrompt };
}

export function calculateCohortMetrics(
  filteredPrompts: BuyerPrompt[],
  filteredLogs: MentionLog[],
  schemaAudits: SchemaAuditItem[]
): CohortMetrics {
  const brandMentions = filteredLogs.filter((l) => l.brandMentioned).length;
  const rivalMentionCounts = new Map<string, number>();
  for (const rival of COMPETITORS) {
    rivalMentionCounts.set(rival, 0);
  }

  const sentimentCounts: Record<SentimentRole, number> = {
    recommended: 0,
    compared: 0,
    caveated: 0,
    excluded: 0,
  };

  let excludedCount = 0;
  let highDriftCount = 0;

  for (const log of filteredLogs) {
    sentimentCounts[log.sentimentRole] += 1;
    if (log.sentimentRole === 'excluded') excludedCount += 1;
    if (Math.abs(log.previousSocDelta) > 10) highDriftCount += 1;
    for (const rival of log.competitorMentions) {
      rivalMentionCounts.set(rival, (rivalMentionCounts.get(rival) ?? 0) + 1);
    }
  }

  let totalCategoryMentions = brandMentions;
  for (const count of rivalMentionCounts.values()) {
    totalCategoryMentions += count;
  }

  const shareOfCitation =
    totalCategoryMentions > 0 ? (brandMentions / totalCategoryMentions) * 100 : 0;

  const recommendationRate =
    filteredLogs.length > 0 ? (sentimentCounts.recommended / filteredLogs.length) * 100 : 0;

  const competitorRows: BrandMetricsRow[] = [
    {
      brand: PRIMARY_BRAND,
      isPrimary: true,
      mentions: brandMentions,
      socPercent: shareOfCitation,
      recommendedCount: sentimentCounts.recommended,
      comparedCount: sentimentCounts.compared,
      caveatedCount: sentimentCounts.caveated,
    },
    ...COMPETITORS.map((rival) => {
      const mentions = rivalMentionCounts.get(rival) ?? 0;
      const socPercent =
        totalCategoryMentions > 0 ? (mentions / totalCategoryMentions) * 100 : 0;
      const rec = Math.round(mentions * 0.42);
      const comp = Math.round(mentions * 0.39);
      const cav = Math.max(0, mentions - rec - comp);
      return {
        brand: rival,
        isPrimary: false,
        mentions,
        socPercent,
        recommendedCount: rec,
        comparedCount: comp,
        caveatedCount: cav,
      };
    }),
  ].sort((a, b) => b.socPercent - a.socPercent);

  const topRival = competitorRows.find((r) => !r.isPrimary);
  const topRivalName = topRival?.brand ?? 'RivalOne';
  const topRivalSoc = topRival?.socPercent ?? 0;
  const competitorGap = shareOfCitation - topRivalSoc;

  const promptStageMap = new Map<string, BuyerPrompt['stage']>();
  for (const prompt of filteredPrompts) {
    promptStageMap.set(prompt.id, prompt.stage);
  }

  const funnelRows: FunnelCoverageRow[] = FUNNEL_STAGES.map((stage) => {
    const stagePrompts = filteredPrompts.filter((p) => p.stage === stage);
    const stageLogs = filteredLogs.filter((l) => promptStageMap.get(l.promptId) === stage);
    const sBrand = stageLogs.filter((l) => l.brandMentioned).length;
    let sRivals = 0;
    let sRec = 0;
    let sExcl = 0;
    for (const log of stageLogs) {
      sRivals += log.competitorMentions.length;
      if (log.sentimentRole === 'recommended') sRec += 1;
      if (log.sentimentRole === 'excluded') sExcl += 1;
    }
    const sTotal = sBrand + sRivals;
    return {
      stage,
      label: STAGE_LABELS[stage],
      promptCount: stagePrompts.length,
      brandMentions: sBrand,
      totalCategoryMentions: sTotal,
      socPercent: sTotal > 0 ? (sBrand / sTotal) * 100 : 0,
      recommendedCount: sRec,
      excludedCount: sExcl,
    };
  });

  const projectedSchemaLift = schemaAudits
    .filter((item) => item.status === 'Fixed')
    .reduce((sum, item) => sum + item.estimatedSocLift, 0);

  const potentialRemainingLift = schemaAudits
    .filter((item) => item.status !== 'Fixed')
    .reduce((sum, item) => sum + item.estimatedSocLift, 0);

  return {
    totalPrompts: filteredPrompts.length,
    totalLogs: filteredLogs.length,
    brandMentions,
    totalCategoryMentions,
    shareOfCitation,
    recommendationRate,
    topRivalName,
    topRivalSoc,
    competitorGap,
    projectedSchemaLift,
    potentialRemainingLift,
    excludedCount,
    highDriftCount,
    competitorRows,
    funnelRows,
    sentimentCounts,
  };
}

