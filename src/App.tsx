import React from 'react';
import { useAeoStore } from './hooks/useAeoStore';
import { TopBar } from './components/layout/TopBar';
import { LeftNav } from './components/layout/LeftNav';
import { CohortTriageRail } from './components/layout/CohortTriageRail';
import { OverviewView } from './components/views/OverviewView';
import { BenchmarkView } from './components/views/BenchmarkView';
import { SchemaQueueView } from './components/views/SchemaQueueView';
import { SettingsExportsView } from './components/views/SettingsExportsView';
import { AboutView } from './components/views/AboutView';
import { EvidenceDrawer } from './components/drawer/EvidenceDrawer';
import { ToastStack } from './components/ui/ToastStack';

export function App(): React.ReactElement {
  const store = useAeoStore();
  const openSchemaCount = store.schemaAudits.filter((s) => s.status !== 'Fixed').length;

  return (
    <div className="h-screen w-full bg-canvas text-text-primary flex flex-col overflow-hidden">
      {/* Top Utility Bar (48px) */}
      <TopBar
        filters={store.filters}
        totalPrompts={store.prompts.length}
        filteredPromptCount={store.filteredPrompts.length}
        onSearchChange={store.setSearchQuery}
        onToggleEngine={store.toggleEngine}
        onSelectAllEngines={store.selectAllEngines}
        onRunCohort={store.runCohortBatch}
      />

      {/* Split-Pane Body */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Navigation Rail */}
        <LeftNav
          activeView={store.activeView}
          expanded={store.navExpanded}
          openSchemaCount={openSchemaCount}
          onSelectView={store.setActiveView}
          onToggleExpand={() => store.setNavExpanded((prev) => !prev)}
        />

        {/* Cohort Triage Rail (Overview & Benchmark views) */}
        {store.activeView === 'overview' || store.activeView === 'benchmark' ? (
          <CohortTriageRail
            filters={store.filters}
            totalPrompts={store.prompts.length}
            stageCounts={store.stageContextCounts.stageCounts}
            excludedPrompts={store.stageContextCounts.excludedPrompts}
            driftPrompts={store.stageContextCounts.driftPrompts}
            sentimentCounts={store.metrics.sentimentCounts}
            onSelectStage={store.setStage}
            onSelectSentiment={store.setSentiment}
            onToggleExcludedOnly={store.toggleExcludedOnly}
            onToggleHighDriftOnly={store.toggleHighDriftOnly}
            onResetFilters={store.resetFilters}
          />
        ) : null}

        {/* Main Telemetry Canvas */}
        <main className="flex-1 min-w-0 overflow-y-auto telemetry-grid-bg p-4 lg:p-5">
          <div className="max-w-[1440px] mx-auto">
            {store.activeView === 'overview' ? (
              <OverviewView
                metrics={store.metrics}
                filteredPrompts={store.filteredPrompts}
                latestByPrompt={store.latestByPrompt}
                fixedSchemaCount={store.fixedSchemaCount}
                totalSchemaCount={store.schemaAudits.length}
                onSelectStage={(stage) => {
                  store.setStage(stage);
                  store.setActiveView('benchmark');
                }}
                onOpenEvidence={store.openEvidenceDrawer}
                onNavigate={store.setActiveView}
              />
            ) : store.activeView === 'benchmark' ? (
              <BenchmarkView
                prompts={store.filteredPrompts}
                latestByPrompt={store.latestByPrompt}
                filters={store.filters}
                onSelectStage={store.setStage}
                onResetFilters={store.resetFilters}
                onOpenEvidence={store.openEvidenceDrawer}
                onSimulateRun={store.simulatePromptRun}
              />
            ) : store.activeView === 'schema' ? (
              <SchemaQueueView
                items={store.schemaAudits}
                projectedLift={store.metrics.projectedSchemaLift}
                remainingLift={store.metrics.potentialRemainingLift}
                onUpdateStatus={store.updateSchemaStatus}
                onNotifyCopy={(id) =>
                  store.pushToast(
                    'JSON-LD copied to clipboard',
                    `Patch ${id} is ready to paste into <head>`,
                    'positive'
                  )
                }
              />
            ) : store.activeView === 'settings' ? (
              <SettingsExportsView
                filteredPrompts={store.filteredPrompts}
                latestByPrompt={store.latestByPrompt}
                totalRunCount={store.totalRunCount}
                onExportToast={(label) => store.pushToast(label, undefined, 'positive')}
              />
            ) : (
              <AboutView
                onNotify={(title, description) =>
                  store.pushToast(title, description, 'positive')
                }
              />
            )}
          </div>
        </main>
      </div>

      {/* Slide-Over Citation Evidence Drawer */}
      <EvidenceDrawer
        prompt={store.selectedPrompt}
        promptLogs={store.selectedPromptLogs}
        activeEngine={store.drawerEngine}
        onSelectEngine={store.setDrawerEngine}
        onClose={store.closeEvidenceDrawer}
        onSimulateRun={store.simulatePromptRun}
      />

      {/* Toast Notifications */}
      <ToastStack toasts={store.toasts} onDismiss={store.dismissToast} />
    </div>
  );
}

export default App;

