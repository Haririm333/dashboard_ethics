import { Box } from '../components/Box';
import { SECTION_E_DATA } from '../data/data';

export function SectionE() {
  return (
    <section className="section-block" aria-labelledby="section-e-heading">
      <h2 id="section-e-heading" className="section-heading">
        {SECTION_E_DATA.sectionTitle}
      </h2>

      <Box id="visual-minamata-timeline">
        <h3>{SECTION_E_DATA.timelineTitle}</h3>
        <p className="chart-takeaway">{SECTION_E_DATA.timelineTakeaway}</p>
        <div className="callout-strip">{SECTION_E_DATA.calloutValue}</div>

        <div className="timeline-track" role="list" aria-label="Minamata timeline 1932 to 2017">
          {SECTION_E_DATA.minamataTimeline.map((ev) => (
            <div key={ev.year} className="timeline-node" role="listitem">
              <div className="timeline-year">{ev.year}</div>
              <div>
                <strong>{ev.label}</strong>
              </div>
              <div style={{ fontSize: '0.875rem', marginTop: 4 }}>{ev.detail}</div>
            </div>
          ))}
        </div>

        <div className="chart-footer-bar">
          <span className="chart-source">Source: {SECTION_E_DATA.source}</span>
        </div>
      </Box>

      <div className="two-col-grid" style={{ marginTop: 16 }}>
        {SECTION_E_DATA.caseStudies.map((cs) => (
          <Box key={cs.id} id={cs.id}>
            <h3>
              {cs.title} ({cs.period})
            </h3>
            <div className="data-table-wrap">
              <table>
                <tbody>
                  {cs.stats.map((st) => (
                    <tr key={st.label}>
                      <th>{st.label}</th>
                      <td>
                        <strong>{st.value}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="chart-note" style={{ marginBottom: 0 }}>
              {SECTION_E_DATA.disputedFootnote}
            </p>
          </Box>
        ))}
      </div>
    </section>
  );
}
