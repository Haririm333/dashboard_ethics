import { useRef } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { Card } from '../components/Card';
import { STORAGE_KEY, useEthicsStore, type EthicsWorkspaceData } from '../store/useEthicsStore';
import { triggerFileDownload } from '../utils/calculations';

export function SettingsView() {
  const settings = useEthicsStore((s) => s.settings);
  const evidence = useEthicsStore((s) => s.evidence);
  const cases = useEthicsStore((s) => s.cases);
  const milestones = useEthicsStore((s) => s.milestones);
  const reviews = useEthicsStore((s) => s.reviews);
  const savedScenarios = useEthicsStore((s) => s.savedScenarios);
  const slides = useEthicsStore((s) => s.slides);
  const feedbackChecklist = useEthicsStore((s) => s.feedbackChecklist);

  const updateSettings = useEthicsStore((s) => s.updateSettings);
  const importWorkspace = useEthicsStore((s) => s.importWorkspace);
  const resetToSeed = useEthicsStore((s) => s.resetToSeed);
  const pushToast = useEthicsStore((s) => s.pushToast);

  const fileRef = useRef<HTMLInputElement>(null);

  const handleExportWorkspace = () => {
    const payload: EthicsWorkspaceData = {
      evidence,
      cases,
      milestones,
      reviews,
      savedScenarios,
      slides,
      feedbackChecklist,
      settings,
    };
    triggerFileDownload(
      'ethicslens-workspace-backup.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    pushToast({ message: 'Workspace JSON exported', tone: 'success' });
  };

  const handleImportWorkspace = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as EthicsWorkspaceData;
      importWorkspace(parsed);
    } catch {
      pushToast({ message: 'Invalid workspace JSON file', tone: 'warning' });
    }
    e.target.value = '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h1>Settings</h1>
        <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
          Configure display units, talk-time target, and local workspace persistence ({STORAGE_KEY}
          ).
        </p>
      </div>

      <div className="grid2">
        <Card title="Preferences">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label>
              Unit notation
              <select
                className="select"
                value={settings.unitSystem}
                onChange={(e) =>
                  updateSettings({ unitSystem: e.target.value as 'metric' | 'short' })
                }
              >
                <option value="metric">Published shorthand (bn t, Mt, US$ bn)</option>
                <option value="short">Expanded metric notation</option>
              </select>
            </label>

            <label>
              Target presentation talk time (minutes)
              <input
                type="number"
                min={5}
                max={60}
                className="input tabular"
                value={settings.targetTalkMinutes}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val) && val > 0) {
                    updateSettings({ targetTalkMinutes: val });
                  }
                }}
              />
            </label>
          </div>
        </Card>

        <Card title="Workspace data management" subtitle="Persisted automatically in localStorage">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={handleImportWorkspace}
            />
            <button type="button" className="btn" onClick={handleExportWorkspace}>
              <Download size={14} />
              Export full workspace JSON
            </button>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
              <Upload size={14} />
              Import workspace JSON
            </button>
            <button type="button" className="btn btnDanger" onClick={resetToSeed}>
              <RotateCcw size={14} />
              Reset to seed data
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
