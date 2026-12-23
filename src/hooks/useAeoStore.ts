import { useCallback, useMemo, useRef, useState } from 'react';
import type {
  ActiveView,
  BuyerPrompt,
  EngineName,
  FunnelStage,
  MentionLog,
  SchemaAuditItem,
  SchemaStatus,
  SentimentRole,
  ToastItem,
  TriageFilters,
} from '../types/aeo';
import { ENGINE_NAMES } from '../types/aeo';
import {
  INITIAL_LOGS,
  INITIAL_PROMPTS,
  INITIAL_SCHEMA_AUDITS,
} from '../data/mockBenchmark';
import {
  calculateCohortMetrics,
  filterPromptsAndLogs,
  getLatestLogsByPrompt,
} from '../lib/metrics';
import { buildSimulatedMentionLog } from '../lib/format';

const DEFAULT_FILTERS: TriageFilters = {
  selectedEngines: [...ENGINE_NAMES],
  selectedStage: 'all',
  selectedSentiment: 'all',
  searchQuery: '',
  excludedOnly: false,
  highDriftOnly: false,
};

export function useAeoStore() {
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [navExpanded, setNavExpanded] = useState<boolean>(true);
  const [prompts] = useState<BuyerPrompt[]>(INITIAL_PROMPTS);
  const [logs, setLogs] = useState<MentionLog[]>(INITIAL_LOGS);
  const [schemaAudits, setSchemaAudits] = useState<SchemaAuditItem[]>(INITIAL_SCHEMA_AUDITS);
  const [filters, setFilters] = useState<TriageFilters>(DEFAULT_FILTERS);
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [drawerEngine, setDrawerEngine] = useState<EngineName>('ChatGPT');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const simCounterRef = useRef<number>(1);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastItem['tone'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleEngine = useCallback((engine: EngineName) => {
    setFilters((prev) => {
      const exists = prev.selectedEngines.includes(engine);
      if (exists && prev.selectedEngines.length === 1) {
        return prev; // Keep at least one active engine
      }
      const next = exists
        ? prev.selectedEngines.filter((e) => e !== engine)
        : [...prev.selectedEngines, engine];
      return { ...prev, selectedEngines: next };
    });
  }, []);

  const selectAllEngines = useCallback(() => {
    setFilters((prev) => ({ ...prev, selectedEngines: [...ENGINE_NAMES] }));
  }, []);

  const setStage = useCallback((stage: FunnelStage | 'all') => {
    setFilters((prev) => ({ ...prev, selectedStage: stage }));
  }, []);

  const setSentiment = useCallback((sentiment: SentimentRole | 'all') => {
    setFilters((prev) => ({ ...prev, selectedSentiment: sentiment }));
  }, []);

  const setSearchQuery = useCallback((searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  }, []);

  const toggleExcludedOnly = useCallback(() => {
    setFilters((prev) => ({ ...prev, excludedOnly: !prev.excludedOnly }));
  }, []);

  const toggleHighDriftOnly = useCallback(() => {
    setFilters((prev) => ({ ...prev, highDriftOnly: !prev.highDriftOnly }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const fixedSchemaCount = useMemo(
    () => schemaAudits.filter((s) => s.status === 'Fixed').length,
    [schemaAudits]
  );

  const { filteredPrompts, filteredLogs, latestByPrompt } = useMemo(
    () => filterPromptsAndLogs(prompts, logs, filters),
    [prompts, logs, filters]
  );

  // Unfiltered stage counts for triage rail context (respects engine selection)
  const stageContextCounts = useMemo(() => {
    const engineLatest = getLatestLogsByPrompt(logs, {
      selectedEngines: filters.selectedEngines,
    });
    const stageCounts: Record<FunnelStage, number> = {
      discovery: 0,
      comparison: 0,
      pricing_roi: 0,
      integration: 0,
      security_compliance: 0,
    };
    let excludedPrompts = 0;
    let driftPrompts = 0;

    for (const p of prompts) {
      stageCounts[p.stage] += 1;
      const pLogs = engineLatest.get(p.id) ?? [];
      if (pLogs.some((l) => l.sentimentRole === 'excluded')) excludedPrompts += 1;
      if (pLogs.some((l) => Math.abs(l.previousSocDelta) > 10)) driftPrompts += 1;
    }

    return { stageCounts, excludedPrompts, driftPrompts };
  }, [prompts, logs, filters.selectedEngines]);

  const metrics = useMemo(
    () => calculateCohortMetrics(filteredPrompts, filteredLogs, schemaAudits),
    [filteredPrompts, filteredLogs, schemaAudits]
  );

  const simulatePromptRun = useCallback(
    (promptId: string, engine?: EngineName) => {
      const prompt = prompts.find((p) => p.id === promptId);
      if (!prompt) return;
      const targetEngine = engine ?? filters.selectedEngines[0] ?? 'ChatGPT';
      const newLog = buildSimulatedMentionLog(
        prompt,
        targetEngine,
        simCounterRef.current,
        fixedSchemaCount
      );
      simCounterRef.current += 1;
      setLogs((prev) => [...prev, newLog]);
      pushToast(
        `Simulated ${prompt.id} on ${targetEngine}`,
        `New status: ${newLog.sentimentRole.toUpperCase()} (${newLog.previousSocDelta >= 0 ? '+' : ''}${newLog.previousSocDelta.toFixed(1)} pp)`,
        newLog.sentimentRole === 'recommended' ? 'positive' : 'info'
      );
    },
    [prompts, filters.selectedEngines, fixedSchemaCount, pushToast]
  );

  const runCohortBatch = useCallback(() => {
    const batch = filteredPrompts.slice(0, 5);
    if (batch.length === 0) {
      pushToast('No prompts in active cohort', 'Clear filters to run a batch.', 'caution');
      return;
    }
    const targetEngine = filters.selectedEngines[0] ?? 'ChatGPT';
    const created: MentionLog[] = batch.map((prompt) => {
      const log = buildSimulatedMentionLog(
        prompt,
        targetEngine,
        simCounterRef.current,
        fixedSchemaCount
      );
      simCounterRef.current += 1;
      return log;
    });
    setLogs((prev) => [...prev, ...created]);
    pushToast(
      `Cohort batch simulated (${created.length} prompts)`,
      `Engine: ${targetEngine} · Provenance: SYNTHETIC`,
      'positive'
    );
  }, [filteredPrompts, filters.selectedEngines, fixedSchemaCount, pushToast]);

  const updateSchemaStatus = useCallback(
    (id: string, status: SchemaStatus) => {
      const target = schemaAudits.find((item) => item.id === id);
      if (!target) return;
      setSchemaAudits((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      if (status === 'Fixed') {
        pushToast(
          `Schema marked Fixed (${target.id})`,
          `Projected SoC lift +${target.estimatedSocLift.toFixed(1)} pp applied`,
          'positive'
        );
      } else {
        pushToast(
          `Schema updated to ${status}`,
          `${target.schemaType} · ${target.missingField}`,
          'info'
        );
      }
    },
    [schemaAudits, pushToast]
  );

  const openEvidenceDrawer = useCallback(
    (promptId: string, preferredEngine?: EngineName) => {
      setSelectedPromptId(promptId);
      const nextEngine = preferredEngine ?? filters.selectedEngines[0] ?? 'ChatGPT';
      setDrawerEngine(nextEngine);
    },
    [filters.selectedEngines]
  );

  const closeEvidenceDrawer = useCallback(() => {
    setSelectedPromptId(null);
  }, []);

  const selectedPrompt = useMemo(
    () => prompts.find((p) => p.id === selectedPromptId) ?? null,
    [prompts, selectedPromptId]
  );

  const selectedPromptLogs = useMemo(() => {
    if (!selectedPromptId) return [];
    const byEngine = new Map<EngineName, MentionLog>();
    for (const log of logs) {
      if (log.promptId !== selectedPromptId) continue;
      const existing = byEngine.get(log.engine);
      if (!existing || log.runDate >= existing.runDate) {
        byEngine.set(log.engine, log);
      }
    }
    return ENGINE_NAMES.map((engine) => byEngine.get(engine)).filter(
      (item): item is MentionLog => item !== undefined
    );
  }, [logs, selectedPromptId]);

  const totalRunCount = logs.length;

  return {
    activeView,
    setActiveView,
    navExpanded,
    setNavExpanded,
    prompts,
    filteredPrompts,
    filteredLogs,
    latestByPrompt,
    stageContextCounts,
    schemaAudits,
    fixedSchemaCount,
    filters,
    toggleEngine,
    selectAllEngines,
    setStage,
    setSentiment,
    setSearchQuery,
    toggleExcludedOnly,
    toggleHighDriftOnly,
    resetFilters,
    metrics,
    simulatePromptRun,
    runCohortBatch,
    updateSchemaStatus,
    selectedPrompt,
    selectedPromptLogs,
    drawerEngine,
    setDrawerEngine,
    openEvidenceDrawer,
    closeEvidenceDrawer,
    toasts,
    pushToast,
    dismissToast,
    totalRunCount,
  };
}

