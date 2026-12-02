import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Copy, Plus, Printer, Save, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import {
  DECISION_STEPS,
  ETHICAL_PRINCIPLES,
  ETHICS_DUTIES_ALL,
  OVERARCHING_RULES,
  TOPIC_COLORS,
  type DecisionStepDef,
  type EthicalReview,
  type RiskRating,
} from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import { getEvidenceRecord } from '../utils/calculations';

function createBlankReview(): EthicalReview {
  return {
    id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    projectName: 'New Engineering Ethics Review',
    stream: 'Chemical process or waste stream',
    updatedAt: new Date().toISOString().slice(0, 10),
    steps: {
      identify: { answer: '', notes: '', riskRating: 'Medium' },
      assess: { answer: '', notes: '', riskRating: 'Medium' },
      consult: { answer: '', notes: '', riskRating: 'Low' },
      act: { answer: '', notes: '', riskRating: 'Low' },
    },
    dutiesChecked: [],
  };
}

export function EthicsToolkitView() {
  const reviews = useEthicsStore((s) => s.reviews);
  const evidence = useEthicsStore((s) => s.evidence);
  const saveReview = useEthicsStore((s) => s.saveReview);
  const duplicateReview = useEthicsStore((s) => s.duplicateReview);
  const deleteReview = useEthicsStore((s) => s.deleteReview);

  const navigate = useNavigate();
  const [draft, setDraft] = useState<EthicalReview>(() =>
    reviews[0] ? structuredClone(reviews[0]) : createBlankReview()
  );
  const [activeStepId, setActiveStepId] = useState<DecisionStepDef['id']>('identify');
  const [showPrintable, setShowPrintable] = useState(false);

  const activeStep = DECISION_STEPS.find((s) => s.id === activeStepId) ?? DECISION_STEPS[0];

  const handleLoadReview = (rev: EthicalReview) => {
    setDraft(structuredClone(rev));
  };

  const handleNewReview = () => {
    const fresh = createBlankReview();
    setDraft(fresh);
    saveReview(fresh);
  };

  const toggleDuty = (duty: string) => {
    setDraft((prev) => ({
      ...prev,
      dutiesChecked: prev.dutiesChecked.includes(duty)
        ? prev.dutiesChecked.filter((d) => d !== duty)
        : [...prev.dutiesChecked, duty],
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Ethics Toolkit</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            Interactive 4-step decision wizard, saved project reviews, and principles linked to
            evidence.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} className="no-print">
          <button type="button" className="btn" onClick={handleNewReview}>
            <Plus size={14} />
            New review
          </button>
          <button type="button" className="btn btnPrimary" onClick={() => saveReview(draft)}>
            <Save size={14} />
            Save review
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setShowPrintable(true);
              setTimeout(() => window.print(), 80);
            }}
          >
            <Printer size={14} />
            Print summary
          </button>
        </div>
      </div>

      {/* Overarching rules */}
      <div
        style={{
          padding: '10px 14px',
          borderRadius: 8,
          background: '#FFFFFF',
          border: `1px solid ${TOPIC_COLORS.Ethics}`,
          borderLeft: `4px solid ${TOPIC_COLORS.Ethics}`,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <span>
          <strong>Overarching rules:</strong> {OVERARCHING_RULES.join(' · ')}
        </span>
        <span className="muted" style={{ fontSize: '0.8125rem' }}>
          Safety first: public health and environmental integrity ahead of cost or schedule.
        </span>
      </div>

      <div className="grid3" style={{ alignItems: 'start' }}>
        {/* Saved reviews sidebar list */}
        <Card title="Saved reviews" subtitle={`${reviews.length} stored`} className="no-print">
          {reviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 12 }}>
              <p className="muted">No saved reviews yet.</p>
              <button type="button" className="btn btnSmall" onClick={handleNewReview}>
                Create review
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {reviews.map((rev) => {
                const isSelected = rev.id === draft.id;
                return (
                  <div
                    key={rev.id}
                    style={{
                      padding: 10,
                      borderRadius: 6,
                      border: `1px solid ${isSelected ? TOPIC_COLORS.Chemicals : '#E2E6EE'}`,
                      background: isSelected ? '#EEF4FC' : '#FFFFFF',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadReview(rev)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        width: '100%',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ fontWeight: 600 }}>{rev.projectName}</div>
                      <div className="muted" style={{ fontSize: '0.75rem' }}>
                        {rev.stream} · {rev.updatedAt}
                      </div>
                    </button>
                    <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                      <button
                        type="button"
                        className="btn btnSmall"
                        aria-label={`Duplicate ${rev.projectName}`}
                        onClick={() => duplicateReview(rev.id)}
                      >
                        <Copy size={12} />
                        Duplicate
                      </button>
                      <button
                        type="button"
                        className="btn btnSmall btnDanger"
                        aria-label={`Delete ${rev.projectName}`}
                        onClick={() => deleteReview(rev.id)}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* 4-step interactive wizard */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Project ethics wizard">
            <div className="grid2" style={{ marginBottom: 14 }}>
              <label>
                Project name
                <input
                  type="text"
                  className="input"
                  value={draft.projectName}
                  onChange={(e) => setDraft({ ...draft, projectName: e.target.value })}
                />
              </label>
              <label>
                Chemical / waste stream
                <input
                  type="text"
                  className="input"
                  value={draft.stream}
                  onChange={(e) => setDraft({ ...draft, stream: e.target.value })}
                />
              </label>
            </div>

            <div className="grid4" style={{ marginBottom: 14 }} role="tablist" aria-label="Decision steps">
              {DECISION_STEPS.map((st) => {
                const isCurrent = st.id === activeStepId;
                const rating = draft.steps[st.id].riskRating;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    className={`btn ${isCurrent ? 'btnPrimary' : ''}`}
                    style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '10px 12px' }}
                    onClick={() => setActiveStepId(st.id)}
                  >
                    <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>Step {st.stepNumber}</span>
                    <span style={{ fontWeight: 700 }}>{st.title}</span>
                    <span style={{ fontSize: '0.7rem' }}>Risk: {rating}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ padding: 14, borderRadius: 8, background: '#F8FAFC', border: '1px solid #E2E6EE' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <div>
                  <h3 style={{ fontSize: '1rem' }}>
                    {activeStep.stepNumber}. {activeStep.title}: “{activeStep.keyQuestion}”
                  </h3>
                  <div className="muted" style={{ fontSize: '0.8125rem' }}>
                    Typical action: {activeStep.typicalAction} · Duties: {activeStep.duties.join(', ')}
                  </div>
                </div>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Risk rating:</span>
                  <select
                    className="select"
                    style={{ width: 'auto' }}
                    value={draft.steps[activeStep.id].riskRating}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        steps: {
                          ...draft.steps,
                          [activeStep.id]: {
                            ...draft.steps[activeStep.id],
                            riskRating: e.target.value as RiskRating,
                          },
                        },
                      })
                    }
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </label>
              </div>

              <label style={{ display: 'block', marginBottom: 10 }}>
                Response to key question
                <textarea
                  className="textarea"
                  placeholder={`Answer: ${activeStep.keyQuestion}`}
                  value={draft.steps[activeStep.id].answer}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      steps: {
                        ...draft.steps,
                        [activeStep.id]: {
                          ...draft.steps[activeStep.id],
                          answer: e.target.value,
                        },
                      },
                    })
                  }
                />
              </label>

              <label style={{ display: 'block' }}>
                Supporting notes &amp; verification evidence
                <textarea
                  className="textarea"
                  value={draft.steps[activeStep.id].notes}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      steps: {
                        ...draft.steps,
                        [activeStep.id]: {
                          ...draft.steps[activeStep.id],
                          notes: e.target.value,
                        },
                      },
                    })
                  }
                />
              </label>
            </div>

            <div style={{ marginTop: 14 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Engineering duties checklist</div>
              <div className="grid3">
                {ETHICS_DUTIES_ALL.map((duty) => (
                  <label
                    key={duty}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 10px',
                      border: '1px solid #E2E6EE',
                      borderRadius: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={draft.dutiesChecked.includes(duty)}
                      onChange={() => toggleDuty(duty)}
                    />
                    <span>{duty}</span>
                  </label>
                ))}
              </div>
            </div>
          </Card>

          {/* One-page Ethical Review Summary */}
          <Card
            title="Ethical review summary"
            subtitle={`${draft.projectName} · ${draft.stream}`}
            headerRight={
              <button
                type="button"
                className="btn btnSmall no-print"
                onClick={() => setShowPrintable((p) => !p)}
              >
                {showPrintable ? 'Compact' : 'Expand full summary'}
              </button>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DECISION_STEPS.map((st) => {
                const resp = draft.steps[st.id];
                return (
                  <div
                    key={st.id}
                    style={{
                      padding: 10,
                      borderRadius: 6,
                      border: '1px solid #E2E6EE',
                      background: '#F8FAFC',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>
                        {st.stepNumber}. {st.title} ({st.keyQuestion})
                      </strong>
                      <span className="badge">{resp.riskRating} risk</span>
                    </div>
                    <div style={{ marginTop: 4, fontSize: '0.8125rem' }}>
                      {resp.answer || <span className="muted">No response entered.</span>}
                    </div>
                    {showPrintable && resp.notes ? (
                      <div className="muted" style={{ marginTop: 4, fontSize: '0.75rem' }}>
                        Notes: {resp.notes}
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <div style={{ fontSize: '0.8125rem' }}>
                <strong>Duties verified ({draft.dutiesChecked.length}/{ETHICS_DUTIES_ALL.length}):</strong>{' '}
                {draft.dutiesChecked.length > 0 ? draft.dutiesChecked.join(', ') : 'None selected'}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Principles */}
      <Card title="Four ethical principles linked to evidence" subtitle="Grounded in the 2025 ISP-CWP evidence base">
        <div className="grid4">
          {ETHICAL_PRINCIPLES.map((pr) => {
            const ev = getEvidenceRecord(evidence, pr.evidenceId);
            return (
              <div
                key={pr.id}
                style={{
                  padding: 12,
                  border: '1px solid #E2E6EE',
                  borderRadius: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <h3>{pr.title}</h3>
                  <p className="muted" style={{ fontSize: '0.8125rem', marginTop: 4 }}>
                    {pr.description}
                  </p>
                  {ev ? (
                    <div className="tabular" style={{ fontSize: '0.875rem', fontWeight: 700, color: TOPIC_COLORS[ev.domain] }}>
                      {ev.metric}: {ev.value} {ev.unit}
                    </div>
                  ) : null}
                </div>
                <button
                  type="button"
                  className="btn btnSmall"
                  onClick={() => navigate(pr.targetRoute)}
                >
                  {pr.targetLabel}
                  <ArrowUpRight size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
