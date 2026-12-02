import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, Edit3, Plus, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { FRAMEWORK_AT_A_GLANCE, TOPIC_COLORS, type GovernanceMilestone, type MilestoneStatus } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import { isMilestoneStale } from '../utils/calculations';

interface MilestoneFormState {
  date: string;
  title: string;
  location: string;
  summary: string;
  status: MilestoneStatus;
  lastChecked: string;
  source: string;
  url: string;
}

const EMPTY_MS: MilestoneFormState = {
  date: '',
  title: '',
  location: '',
  summary: '',
  status: 'Upcoming',
  lastChecked: new Date().toISOString().slice(0, 10),
  source: 'UNEP ISP-CWP Portal',
  url: 'https://www.unep.org/isp-cwp',
};

export function GovernanceTrackerView() {
  const milestones = useEthicsStore((s) => s.milestones);
  const addMilestone = useEthicsStore((s) => s.addMilestone);
  const updateMilestone = useEthicsStore((s) => s.updateMilestone);
  const deleteMilestone = useEthicsStore((s) => s.deleteMilestone);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MilestoneFormState>(EMPTY_MS);
  const [error, setError] = useState('');

  const staleItems = milestones.filter((m) => isMilestoneStale(m.lastChecked));

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_MS);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (m: GovernanceMilestone) => {
    setEditingId(m.id);
    setForm({
      date: m.date,
      title: m.title,
      location: m.location,
      summary: m.summary,
      status: m.status,
      lastChecked: m.lastChecked,
      source: m.source,
      url: m.url,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date.trim()) {
      setError('Date and title are required.');
      return;
    }
    if (editingId) {
      updateMilestone(editingId, form);
    } else {
      addMilestone(form);
    }
    setModalOpen(false);
  };

  const renderStatusChip = (status: MilestoneStatus) => {
    if (status === 'Done') {
      return (
        <span className="badge" style={{ borderColor: TOPIC_COLORS['E-waste'], color: '#0B7A6D', background: '#ECFDF5' }}>
          <CheckCircle2 size={12} />
          Done
        </span>
      );
    }
    if (status === 'Needs check') {
      return (
        <span className="badge" style={{ borderColor: TOPIC_COLORS.Waste, color: '#9A5B00', background: '#FFFBEB' }}>
          <AlertTriangle size={12} />
          Needs check
        </span>
      );
    }
    return (
      <span className="badge" style={{ borderColor: TOPIC_COLORS.Governance, color: '#5B3FD9', background: '#F5F3FF' }}>
        <Clock size={12} />
        Upcoming
      </span>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Governance Tracker</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            2025 ISP-CWP institutional timeline, verification dates, and governance mandate.
          </p>
        </div>
        <button type="button" className="btn btnPrimary" onClick={openAdd}>
          <Plus size={15} />
          Add milestone
        </button>
      </div>

      {staleItems.length > 0 ? (
        <div
          role="alert"
          style={{
            padding: '10px 14px',
            borderRadius: 8,
            border: `1px solid ${TOPIC_COLORS.Waste}`,
            background: '#FFFBEB',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.875rem',
          }}
        >
          <AlertTriangle size={16} color="#9A5B00" />
          <span>
            <strong>30-day check reminder:</strong> {staleItems.length} milestone(s) have not been
            checked in 30 days or more ({staleItems.map((m) => m.title).join(', ')}).
          </span>
        </div>
      ) : null}

      <div className="grid3" style={{ alignItems: 'start' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <Card title="ISP-CWP milestone timeline">
            <div style={{ borderLeft: `2px solid ${TOPIC_COLORS.Governance}`, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {milestones.map((ms) => {
                const stale = isMilestoneStale(ms.lastChecked);
                return (
                  <div
                    key={ms.id}
                    style={{
                      padding: 12,
                      border: '1px solid #E2E6EE',
                      borderRadius: 8,
                      background: '#FFFFFF',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                      <div>
                        <div className="tabular muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                          {ms.date} · {ms.location}
                        </div>
                        <h3 style={{ marginTop: 2 }}>{ms.title}</h3>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {renderStatusChip(ms.status)}
                        <button
                          type="button"
                          className="btn btnSmall"
                          aria-label={`Edit milestone ${ms.title}`}
                          onClick={() => openEdit(ms)}
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          type="button"
                          className="btn btnSmall btnDanger"
                          aria-label={`Delete milestone ${ms.title}`}
                          onClick={() => deleteMilestone(ms.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    <p style={{ marginTop: 6, marginBottom: 8 }}>{ms.summary}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, fontSize: '0.75rem' }}>
                      <span className="muted">
                        Source:{' '}
                        <a href={ms.url} target="_blank" rel="noreferrer" style={{ color: TOPIC_COLORS.Chemicals }}>
                          {ms.source}
                        </a>
                      </span>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <span className="muted">Last checked:</span>
                        <input
                          type="date"
                          aria-label={`Last checked date for ${ms.title}`}
                          className="input tabular"
                          style={{ width: 'auto', padding: '3px 6px', fontSize: '0.75rem' }}
                          value={ms.lastChecked}
                          onChange={(e) => updateMilestone(ms.id, { lastChecked: e.target.value })}
                        />
                        {stale ? (
                          <span style={{ color: '#9A5B00', fontWeight: 600 }}>(&gt;30d)</span>
                        ) : null}
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <Card title="Framework at a glance" subtitle="2025 ISP-CWP governance profile">
          <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FRAMEWORK_AT_A_GLANCE.map((item) => (
              <div key={item.label} style={{ paddingBottom: 10, borderBottom: '1px solid #E2E6EE' }}>
                <dt className="muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                  {item.label}
                </dt>
                <dd style={{ margin: '4px 0 0', fontWeight: 600 }}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>

      <Modal
        open={modalOpen}
        title={editingId ? 'Edit milestone' : 'Add milestone'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {error ? <div style={{ color: '#B91C1C', fontWeight: 600 }}>{error}</div> : null}
          <div className="grid2">
            <label>
              Date display *
              <input
                type="text"
                className="input"
                placeholder="e.g. 3–7 May 2027"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </label>
            <label>
              Status
              <select
                className="select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as MilestoneStatus })}
              >
                <option value="Done">Done</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Needs check">Needs check</option>
              </select>
            </label>
          </div>
          <label>
            Title *
            <input
              type="text"
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>
          <label>
            Location
            <input
              type="text"
              className="input"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </label>
          <label>
            Summary
            <textarea
              className="textarea"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
            />
          </label>
          <div className="grid2">
            <label>
              Last checked
              <input
                type="date"
                className="input"
                value={form.lastChecked}
                onChange={(e) => setForm({ ...form, lastChecked: e.target.value })}
              />
            </label>
            <label>
              Source
              <input
                type="text"
                className="input"
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
              />
            </label>
          </div>
          <label>
            URL
            <input
              type="url"
              className="input"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
            />
          </label>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
            <button type="button" className="btn" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btnPrimary">
              {editingId ? 'Save milestone' : 'Add milestone'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
