import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  SEED_CASES,
  SEED_EVIDENCE,
  SEED_FEEDBACK_CHECKLIST,
  SEED_MILESTONES,
  SEED_REVIEWS,
  SEED_SAVED_SCENARIOS,
  SEED_SETTINGS,
  SEED_SLIDES,
  type AppSettings,
  type CaseRecord,
  type EthicalReview,
  type EvidenceRecord,
  type FeedbackChecklistItem,
  type GovernanceMilestone,
  type SavedScenario,
  type SlideCard,
  type SlideColumn,
} from '../data/seed';

export const STORAGE_KEY = 'ethicslens_workspace_v1';

export interface ToastMessage {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning';
  canUndo?: boolean;
}

interface UndoSnapshot {
  kind: 'case' | 'milestone' | 'review' | 'evidence' | 'scenario';
  label: string;
  data: unknown;
}

export interface EthicsWorkspaceData {
  evidence: EvidenceRecord[];
  cases: CaseRecord[];
  milestones: GovernanceMilestone[];
  reviews: EthicalReview[];
  savedScenarios: SavedScenario[];
  slides: SlideCard[];
  feedbackChecklist: FeedbackChecklistItem[];
  settings: AppSettings;
}

export interface EthicsStoreState extends EthicsWorkspaceData {
  // Transient UI state
  regionFilter: string;
  yearFilter: string;
  commandPaletteOpen: boolean;
  toasts: ToastMessage[];
  lastUndo: UndoSnapshot | null;

  // Global filters / UI
  setRegionFilter: (region: string) => void;
  setYearFilter: (year: string) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  undoLastDelete: () => void;

  // Evidence Register CRUD
  addEvidence: (record: Omit<EvidenceRecord, 'id'>) => void;
  updateEvidence: (id: string, patch: Partial<EvidenceRecord>) => void;
  deleteEvidence: (id: string) => void;
  bulkVerifyEvidence: (ids: string[], verified: boolean) => void;
  importEvidenceRows: (rows: EvidenceRecord[]) => void;

  // Case Library CRUD
  addCase: (record: Omit<CaseRecord, 'id'>) => void;
  updateCase: (id: string, patch: Partial<CaseRecord>) => void;
  deleteCase: (id: string) => void;

  // Governance Milestones CRUD
  addMilestone: (ms: Omit<GovernanceMilestone, 'id'>) => void;
  updateMilestone: (id: string, patch: Partial<GovernanceMilestone>) => void;
  deleteMilestone: (id: string) => void;

  // Scenario Lab saved scenarios
  saveScenario: (scenario: Omit<SavedScenario, 'id' | 'createdAt'>) => void;
  renameScenario: (id: string, name: string) => void;
  deleteScenario: (id: string) => void;

  // Ethics Toolkit reviews
  saveReview: (review: EthicalReview) => void;
  duplicateReview: (id: string) => void;
  deleteReview: (id: string) => void;

  // Presentation Planner
  moveSlide: (id: string, column: SlideColumn) => void;
  updateSlideNotes: (id: string, speakerNotes: string) => void;
  toggleFeedbackItem: (id: string) => void;

  // Settings & Workspace
  updateSettings: (patch: Partial<AppSettings>) => void;
  importWorkspace: (data: EthicsWorkspaceData) => void;
  resetToSeed: () => void;
}

function getSeedState(): EthicsWorkspaceData {
  return {
    evidence: structuredClone(SEED_EVIDENCE),
    cases: structuredClone(SEED_CASES),
    milestones: structuredClone(SEED_MILESTONES),
    reviews: structuredClone(SEED_REVIEWS),
    savedScenarios: structuredClone(SEED_SAVED_SCENARIOS),
    slides: structuredClone(SEED_SLIDES),
    feedbackChecklist: structuredClone(SEED_FEEDBACK_CHECKLIST),
    settings: structuredClone(SEED_SETTINGS),
  };
}

let undoTimerId: ReturnType<typeof setTimeout> | null = null;

export const useEthicsStore = create<EthicsStoreState>()(
  persist(
    (set, get) => ({
      ...getSeedState(),
      regionFilter: 'All',
      yearFilter: 'All',
      commandPaletteOpen: false,
      toasts: [],
      lastUndo: null,

      setRegionFilter: (regionFilter) => set({ regionFilter }),
      setYearFilter: (yearFilter) => set({ yearFilter }),
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),

      pushToast: (toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
        setTimeout(() => {
          get().dismissToast(id);
        }, 5000);
      },

      dismissToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      undoLastDelete: () => {
        const undo = get().lastUndo;
        if (!undo) return;
        if (undoTimerId) clearTimeout(undoTimerId);
        set((state) => {
          switch (undo.kind) {
            case 'case':
              return { cases: [undo.data as CaseRecord, ...state.cases], lastUndo: null };
            case 'milestone':
              return {
                milestones: [...state.milestones, undo.data as GovernanceMilestone],
                lastUndo: null,
              };
            case 'review':
              return { reviews: [undo.data as EthicalReview, ...state.reviews], lastUndo: null };
            case 'evidence':
              return {
                evidence: [undo.data as EvidenceRecord, ...state.evidence],
                lastUndo: null,
              };
            case 'scenario':
              return {
                savedScenarios: [undo.data as SavedScenario, ...state.savedScenarios],
                lastUndo: null,
              };
          }
        });
        get().pushToast({ message: `Restored "${undo.label}"`, tone: 'success' });
      },

      // Evidence CRUD
      addEvidence: (record) => {
        const id = `ev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
        set((state) => ({ evidence: [{ ...record, id }, ...state.evidence] }));
        get().pushToast({ message: `Added metric "${record.metric}"`, tone: 'success' });
      },

      updateEvidence: (id, patch) => {
        set((state) => ({
          evidence: state.evidence.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        }));
        get().pushToast({ message: 'Evidence record updated', tone: 'success' });
      },

      deleteEvidence: (id) => {
        const target = get().evidence.find((e) => e.id === id);
        if (!target) return;
        set((state) => ({
          evidence: state.evidence.filter((e) => e.id !== id),
          lastUndo: { kind: 'evidence', label: target.metric, data: target },
        }));
        if (undoTimerId) clearTimeout(undoTimerId);
        undoTimerId = setTimeout(() => set({ lastUndo: null }), 5000);
        get().pushToast({
          message: `Deleted "${target.metric}"`,
          tone: 'warning',
          canUndo: true,
        });
      },

      bulkVerifyEvidence: (ids, verified) => {
        set((state) => ({
          evidence: state.evidence.map((e) => (ids.includes(e.id) ? { ...e, verified } : e)),
        }));
        get().pushToast({
          message: `Updated verification on ${ids.length} row(s)`,
          tone: 'success',
        });
      },

      importEvidenceRows: (rows) => {
        set({ evidence: rows });
        get().pushToast({ message: `Imported ${rows.length} evidence rows`, tone: 'success' });
      },

      // Cases CRUD
      addCase: (record) => {
        const id = `case-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
        set((state) => ({ cases: [{ ...record, id }, ...state.cases] }));
        get().pushToast({ message: `Added case "${record.title}"`, tone: 'success' });
      },

      updateCase: (id, patch) => {
        set((state) => ({
          cases: state.cases.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }));
        get().pushToast({ message: 'Case updated', tone: 'success' });
      },

      deleteCase: (id) => {
        const target = get().cases.find((c) => c.id === id);
        if (!target) return;
        set((state) => ({
          cases: state.cases.filter((c) => c.id !== id),
          lastUndo: { kind: 'case', label: target.title, data: target },
        }));
        if (undoTimerId) clearTimeout(undoTimerId);
        undoTimerId = setTimeout(() => set({ lastUndo: null }), 5000);
        get().pushToast({
          message: `Deleted case "${target.title}"`,
          tone: 'warning',
          canUndo: true,
        });
      },

      // Milestones CRUD
      addMilestone: (ms) => {
        const id = `ms-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
        set((state) => ({ milestones: [...state.milestones, { ...ms, id }] }));
        get().pushToast({ message: `Added milestone "${ms.title}"`, tone: 'success' });
      },

      updateMilestone: (id, patch) => {
        set((state) => ({
          milestones: state.milestones.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        }));
        get().pushToast({ message: 'Milestone updated', tone: 'success' });
      },

      deleteMilestone: (id) => {
        const target = get().milestones.find((m) => m.id === id);
        if (!target) return;
        set((state) => ({
          milestones: state.milestones.filter((m) => m.id !== id),
          lastUndo: { kind: 'milestone', label: target.title, data: target },
        }));
        if (undoTimerId) clearTimeout(undoTimerId);
        undoTimerId = setTimeout(() => set({ lastUndo: null }), 5000);
        get().pushToast({
          message: `Deleted milestone "${target.title}"`,
          tone: 'warning',
          canUndo: true,
        });
      },

      // Scenarios
      saveScenario: (scenario) => {
        const id = `scen-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
        const createdAt = new Date().toISOString().slice(0, 10);
        set((state) => ({
          savedScenarios: [{ ...scenario, id, createdAt }, ...state.savedScenarios],
        }));
        get().pushToast({ message: `Saved scenario "${scenario.name}"`, tone: 'success' });
      },

      renameScenario: (id, name) => {
        set((state) => ({
          savedScenarios: state.savedScenarios.map((s) => (s.id === id ? { ...s, name } : s)),
        }));
        get().pushToast({ message: 'Scenario renamed', tone: 'success' });
      },

      deleteScenario: (id) => {
        const target = get().savedScenarios.find((s) => s.id === id);
        if (!target) return;
        set((state) => ({
          savedScenarios: state.savedScenarios.filter((s) => s.id !== id),
          lastUndo: { kind: 'scenario', label: target.name, data: target },
        }));
        if (undoTimerId) clearTimeout(undoTimerId);
        undoTimerId = setTimeout(() => set({ lastUndo: null }), 5000);
        get().pushToast({
          message: `Deleted scenario "${target.name}"`,
          tone: 'warning',
          canUndo: true,
        });
      },

      // Ethics Reviews
      saveReview: (review) => {
        const today = new Date().toISOString().slice(0, 10);
        set((state) => {
          const exists = state.reviews.some((r) => r.id === review.id);
          const updated = { ...review, updatedAt: today };
          return {
            reviews: exists
              ? state.reviews.map((r) => (r.id === review.id ? updated : r))
              : [updated, ...state.reviews],
          };
        });
        get().pushToast({ message: `Saved review "${review.projectName}"`, tone: 'success' });
      },

      duplicateReview: (id) => {
        const source = get().reviews.find((r) => r.id === id);
        if (!source) return;
        const copy: EthicalReview = {
          ...structuredClone(source),
          id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          projectName: `${source.projectName} (Copy)`,
          updatedAt: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({ reviews: [copy, ...state.reviews] }));
        get().pushToast({ message: `Duplicated "${source.projectName}"`, tone: 'success' });
      },

      deleteReview: (id) => {
        const target = get().reviews.find((r) => r.id === id);
        if (!target) return;
        set((state) => ({
          reviews: state.reviews.filter((r) => r.id !== id),
          lastUndo: { kind: 'review', label: target.projectName, data: target },
        }));
        if (undoTimerId) clearTimeout(undoTimerId);
        undoTimerId = setTimeout(() => set({ lastUndo: null }), 5000);
        get().pushToast({
          message: `Deleted review "${target.projectName}"`,
          tone: 'warning',
          canUndo: true,
        });
      },

      // Presentation Planner
      moveSlide: (id, column) => {
        set((state) => ({
          slides: state.slides.map((s) => (s.id === id ? { ...s, column } : s)),
        }));
      },

      updateSlideNotes: (id, speakerNotes) => {
        set((state) => ({
          slides: state.slides.map((s) => (s.id === id ? { ...s, speakerNotes } : s)),
        }));
      },

      toggleFeedbackItem: (id) => {
        set((state) => ({
          feedbackChecklist: state.feedbackChecklist.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
          ),
        }));
      },

      // Settings & Workspace
      updateSettings: (patch) => {
        set((state) => ({ settings: { ...state.settings, ...patch } }));
        get().pushToast({ message: 'Settings saved', tone: 'success' });
      },

      importWorkspace: (data) => {
        set({
          evidence: data.evidence ?? getSeedState().evidence,
          cases: data.cases ?? getSeedState().cases,
          milestones: data.milestones ?? getSeedState().milestones,
          reviews: data.reviews ?? getSeedState().reviews,
          savedScenarios: data.savedScenarios ?? getSeedState().savedScenarios,
          slides: data.slides ?? getSeedState().slides,
          feedbackChecklist: data.feedbackChecklist ?? getSeedState().feedbackChecklist,
          settings: data.settings ?? getSeedState().settings,
        });
        get().pushToast({ message: 'Workspace imported', tone: 'success' });
      },

      resetToSeed: () => {
        set({
          ...getSeedState(),
          regionFilter: 'All',
          yearFilter: 'All',
          lastUndo: null,
        });
        get().pushToast({ message: 'Workspace reset to seed data', tone: 'info' });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        evidence: state.evidence,
        cases: state.cases,
        milestones: state.milestones,
        reviews: state.reviews,
        savedScenarios: state.savedScenarios,
        slides: state.slides,
        feedbackChecklist: state.feedbackChecklist,
        settings: state.settings,
      }),
    }
  )
);
