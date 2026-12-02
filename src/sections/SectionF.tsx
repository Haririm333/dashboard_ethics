import { Box } from '../components/Box';
import { SECTION_F_DATA } from '../data/data';

export function SectionF() {
  return (
    <section className="section-block" aria-labelledby="section-f-heading">
      <h2 id="section-f-heading" className="section-heading">
        {SECTION_F_DATA.sectionTitle}
      </h2>

      <Box id="visual-ispcwp-milestones">
        <h3>{SECTION_F_DATA.panelTitle}</h3>

        <div className="four-col-grid" style={{ marginTop: 12 }}>
          {SECTION_F_DATA.milestones.map((ms) => (
            <div key={ms.id} className="timeline-node">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 4,
                }}
              >
                <strong className="tabular">{ms.date}</strong>
                {ms.statusTag ? (
                  <span className="status-tag-outline">{ms.statusTag}</span>
                ) : null}
              </div>
              <div style={{ fontWeight: 700 }}>{ms.title}</div>
              <div style={{ fontSize: '0.875rem', marginBottom: 4 }}>{ms.location}</div>
              <div style={{ fontSize: '0.875rem' }}>{ms.detail}</div>
            </div>
          ))}
        </div>

        <div className="chart-footer-bar">
          <span className="chart-source">Source: {SECTION_F_DATA.source}</span>
        </div>
      </Box>

      <Box className="section-block" id="visual-framework-glance">
        <h3>{SECTION_F_DATA.frameworkAtAGlance.title}</h3>
        <div className="three-col-grid" style={{ marginTop: 10 }}>
          {SECTION_F_DATA.frameworkAtAGlance.items.map((item) => (
            <div key={item.term} className="timeline-node">
              <div style={{ fontSize: '0.875rem' }}>{item.term}</div>
              <div style={{ fontWeight: 700, marginTop: 4 }}>{item.detail}</div>
            </div>
          ))}
        </div>
      </Box>
    </section>
  );
}
