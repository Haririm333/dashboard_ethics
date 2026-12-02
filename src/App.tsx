import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { CommandPalette } from './components/CommandPalette';
import { ToastContainer } from './components/Toast';
import { CaseLibraryView } from './views/CaseLibraryView';
import { ChemicalsView } from './views/ChemicalsView';
import { EthicsToolkitView } from './views/EthicsToolkitView';
import { EvidenceRegisterView } from './views/EvidenceRegisterView';
import { GovernanceTrackerView } from './views/GovernanceTrackerView';
import { HealthImpactView } from './views/HealthImpactView';
import { OverviewView } from './views/OverviewView';
import { PresentationPlannerView } from './views/PresentationPlannerView';
import { ScenarioLabView } from './views/ScenarioLabView';
import { SettingsView } from './views/SettingsView';
import { WasteEwasteView } from './views/WasteEwasteView';

export function App() {
  return (
    <HashRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<OverviewView />} />
          <Route path="/chemicals" element={<ChemicalsView />} />
          <Route path="/health" element={<HealthImpactView />} />
          <Route path="/waste" element={<WasteEwasteView />} />
          <Route path="/scenario" element={<ScenarioLabView />} />
          <Route path="/cases" element={<CaseLibraryView />} />
          <Route path="/governance" element={<GovernanceTrackerView />} />
          <Route path="/ethics" element={<EthicsToolkitView />} />
          <Route path="/register" element={<EvidenceRegisterView />} />
          <Route path="/presentation" element={<PresentationPlannerView />} />
          <Route path="/settings" element={<SettingsView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
      <CommandPalette />
      <ToastContainer />
    </HashRouter>
  );
}

export default App;
