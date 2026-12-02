import { useState } from 'react';
import { Box } from '../components/Box';
import { SECTION_G_DATA } from '../data/data';

interface SectionGProps {
  onSelectPrincipleTarget: (chartId: string) => void;
}

export function SectionG({ onSelectPrincipleTarget }: SectionGProps) {
  const [expandedStepIds, setExpandedStepIds] = useState<string[]>([
    SECTION_G_DATA.steps[0].id,
  ]);

  const toggleStep = (stepId: string) => {
    setExpandedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  return (
    <section className="section-block" aria-labelledby="section-g-heading">
      <h2 id="section-g-heading" className="section-heading">
        {SECTION_G_DATA.sectionTitle}
      </h2>

      <Box id="visual-decision-flow">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <h3>{SECTION_G_DATA.flowTitle}</h3>
          <span className="status-tag-outline">
            {SECTION_G_DATA.overarchingRulesLabel}:{' '}
            {SECTION_G_DATA.overarchingRules.join(' · ')}
          </span>
        </div>

        <div className="four-col-grid">
          {SECTION_G_DATA.steps.map((step) => {
            const isExpanded = expandedStepIds.includes(step.id);
            const panelId = `${step.id}-panel`;
            return (
              <div key={step.id}>
                <button
                  type="button"
                  className={`step-button ${isExpanded ? 'step-button--expanded' : ''}`}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleStep(step.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <strong>
                      {step.stepNumber}. {step.title}
                    </strong>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                      {isExpanded ? '[-]' : '[+]'}
                    </span>
                  </div>

                  {isExpanded ? (
                    <div id={panelId} style={{ marginTop: 10, fontSize: '0.875rem' }}>
                      <p style={{ marginBottom: 6 }}>
                        <strong>Key question:</strong> {step.keyQuestion}
                      </p>
                      <p style={{ marginBottom: 6 }}>
                        <strong>Typical action:</strong> {step.typicalAction}
                      </p>
                      <p style={{ marginBottom: 0 }}>
                        <strong>Engineer duty:</strong> {step.engineerDuty}
                      </p>
                    </div>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>
      </Box>

      <Box className="section-block" id="visual-principles">
        <h3 style={{ marginBottom: 12 }}>{SECTION_G_DATA.principlesTitle}</h3>
        <div className="four-col-grid">
          {SECTION_G_DATA.principles.map((pr) => (
            <button
              key={pr.id}
              type="button"
              className="principle-button"
              onClick={() => onSelectPrincipleTarget(pr.targetChartId)}
            >
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{pr.title}</div>
              <div style={{ fontSize: '0.875rem', marginBottom: 8 }}>
                {pr.evidenceSummary}
              </div>
              <div style={{ fontSize: '0.8125rem', fontWeight: 700, textDecoration: 'underline' }}>
                Jump to: {pr.targetChartLabel}
              </div>
            </button>
          ))}
        </div>
      </Box>
    </section>
  );
}
