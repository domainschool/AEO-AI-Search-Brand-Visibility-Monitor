import { z } from 'zod';

export const FUNNEL_STAGES = [
  'discovery',
  'comparison',
  'pricing_roi',
  'integration',
  'security_compliance',
] as const;

export const FunnelStageSchema = z.enum(FUNNEL_STAGES);
export type FunnelStage = z.infer<typeof FunnelStageSchema>;

export const SENTIMENT_ROLES = [
  'recommended',
  'compared',
  'caveated',
  'excluded',
] as const;

export const SentimentRoleSchema = z.enum(SENTIMENT_ROLES);
export type SentimentRole = z.infer<typeof SentimentRoleSchema>;

export const ENGINE_NAMES = [
  'ChatGPT',
  'Perplexity',
  'Gemini',
  'Claude',
] as const;

export const EngineNameSchema = z.enum(ENGINE_NAMES);
export type EngineName = z.infer<typeof EngineNameSchema>;

export const PROVENANCE_TYPES = ['synthetic', 'cached', 'grounded'] as const;
export const ProvenanceTypeSchema = z.enum(PROVENANCE_TYPES);
export type ProvenanceType = z.infer<typeof ProvenanceTypeSchema>;

export const SCHEMA_STATUSES = ['Open', 'In Review', 'Fixed'] as const;
export const SchemaStatusSchema = z.enum(SCHEMA_STATUSES);
export type SchemaStatus = z.infer<typeof SchemaStatusSchema>;

export const EFFORT_LEVELS = ['Low', 'Medium', 'High'] as const;
export const EffortLevelSchema = z.enum(EFFORT_LEVELS);
export type EffortLevel = z.infer<typeof EffortLevelSchema>;

export const SCHEMA_TYPES = [
  'Organization',
  'SoftwareApplication',
  'Product',
  'FAQPage',
  'sameAs',
] as const;

export const SchemaTypeSchema = z.enum(SCHEMA_TYPES);
export type SchemaType = z.infer<typeof SchemaTypeSchema>;

export const BuyerPromptSchema = z.object({
  id: z.string(),
  text: z.string(),
  stage: FunnelStageSchema,
  persona: z.string(),
  priorityWeight: z.number().min(1).max(5),
});
export type BuyerPrompt = z.infer<typeof BuyerPromptSchema>;

export const MentionLogSchema = z.object({
  id: z.string(),
  promptId: z.string(),
  engine: EngineNameSchema,
  runDate: z.string(),
  brandMentioned: z.boolean(),
  sentimentRole: SentimentRoleSchema,
  citedDomains: z.array(z.string()),
  competitorMentions: z.array(z.string()),
  excerpt: z.string(),
  provenance: ProvenanceTypeSchema,
  previousSocDelta: z.number(),
});
export type MentionLog = z.infer<typeof MentionLogSchema>;

export const SchemaAuditItemSchema = z.object({
  id: z.string(),
  pageUrl: z.string(),
  schemaType: SchemaTypeSchema,
  status: SchemaStatusSchema,
  missingField: z.string(),
  currentSnippet: z.string(),
  recommendedFix: z.string(),
  impactScore: z.number().min(1).max(100),
  effortLevel: EffortLevelSchema,
  estimatedSocLift: z.number().min(0),
});
export type SchemaAuditItem = z.infer<typeof SchemaAuditItemSchema>;

export type ActiveView = 'overview' | 'benchmark' | 'schema' | 'settings' | 'about';

export interface TriageFilters {
  selectedEngines: EngineName[];
  selectedStage: FunnelStage | 'all';
  selectedSentiment: SentimentRole | 'all';
  searchQuery: string;
  excludedOnly: boolean;
  highDriftOnly: boolean;
}

export interface BrandMetricsRow {
  brand: string;
  isPrimary: boolean;
  mentions: number;
  socPercent: number;
  recommendedCount: number;
  comparedCount: number;
  caveatedCount: number;
}

export interface FunnelCoverageRow {
  stage: FunnelStage;
  label: string;
  promptCount: number;
  brandMentions: number;
  totalCategoryMentions: number;
  socPercent: number;
  recommendedCount: number;
  excludedCount: number;
}

export interface CohortMetrics {
  totalPrompts: number;
  totalLogs: number;
  brandMentions: number;
  totalCategoryMentions: number;
  shareOfCitation: number;
  recommendationRate: number;
  topRivalName: string;
  topRivalSoc: number;
  competitorGap: number;
  projectedSchemaLift: number;
  potentialRemainingLift: number;
  excludedCount: number;
  highDriftCount: number;
  competitorRows: BrandMetricsRow[];
  funnelRows: FunnelCoverageRow[];
  sentimentCounts: Record<SentimentRole, number>;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: 'positive' | 'info' | 'caution';
}

export const STAGE_LABELS: Record<FunnelStage, string> = {
  discovery: 'Discovery',
  comparison: 'Comparison',
  pricing_roi: 'Pricing / ROI',
  integration: 'Integration',
  security_compliance: 'Security & Compliance',
};

export const SENTIMENT_LABELS: Record<SentimentRole, string> = {
  recommended: 'Recommended',
  compared: 'Compared',
  caveated: 'Caveated',
  excluded: 'Excluded',
};

