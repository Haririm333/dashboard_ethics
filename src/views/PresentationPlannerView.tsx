import { useState } from 'react';
import { Clock, Download, FileEdit } from 'lucide-react';
import { Card } from '../components/Card';
import { Drawer } from '../components/Drawer';
import { SCENARIO_CONSTANTS, TOPIC_COLORS, type SlideCard, type SlideColumn } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import {
  calcReadingTimeMinutes,
  countWords,
  formatMinutesReadable,
  slidesToMarkdown,
  triggerFileDownload,
} from '../utils/calculations';

const COLUMNS: SlideColumn[] = ['To prepare', 'Ready', 'Rehearsed'];

export function PresentationPlannerView() {
  const slides = useEthicsStore((s) => s.slides);
  const feedbackChecklist = useEthicsStore((s) => s.feedbackChecklist);
  const settings = useEthicsStore((s) => s.settings);
  const moveSlide = useEthicsStore((s) => s.moveSlide);
  const updateSlideNotes = useEthicsStore((s) => s.updateSlideNotes);
  const toggleFeedbackItem = useEthicsStore((s) => s.toggleFeedbackItem);
  const updateSettings = useEthicsStore((s) => s.updateSettings);
  const pushToast = useEthicsStore((s) => s.pushToast);

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);

  const editingSlide: SlideCard | null =
    slides.find((s) => s.id === editingSlideId) ?? null;

  const totalWords = slides.reduce((acc, s) => acc + countWords(s.speakerNotes), 0);
  const totalMinutes = calcReadingTimeMinutes(totalWords, SCENARIO_CONSTANTS.readingWpm);
  const targetMinutes = settings.targetTalkMinutes || SCENARIO_CONSTANTS.defaultTalkTargetMinutes;
  const talkPct = Math.min(100, Math.round((totalMinutes / targetMinutes) * 100));
  const isOverTarget = totalMinutes > targetMinutes;

  const feedbackDone = feedbackChecklist.filter((f) => f.done).length;
  const feedbackPct =
    feedbackChecklist.length > 0
      ? Math.round((feedbackDone / feedbackChecklist.length) * 100)
      : 0;

  const handleDrop = (targetCol: SlideColumn) => {
    if (!draggingId) return;
    moveSlide(draggingId, targetCol);
    setDraggingId(null);
  };

  const handleExportNotes = () => {
    const md = slidesToMarkdown(slides);
    triggerFileDownload('capstone-speaker-notes.md', md, 'text/markdown;charset=utf-8;');
    pushToast({ message: 'Exported speaker notes (.md)', tone: 'success' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Presentation Planner</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            16-slide capstone Kanban board, speaker-note timing ({SCENARIO_CONSTANTS.readingWpm}{' '}
            wpm), and faculty feedback checklist.
          </p>
        </div>

        <button type="button" className="btn btnPrimary" onClick={handleExportNotes}>
          <Download size={14} />
          Export notes (.md)
        </button>
      </div>

      {/* Talk time bar + Faculty feedback checklist */}
      <div className="grid2">
        <Card
          title="Estimated talk time"
          subtitle={`Computed at ${SCENARIO_CONSTANTS.readingWpm} words/min across ${totalWords} total words`}
          headerRight={
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem' }}>
              <span className="muted">Target (min)</span>
              <input
                type="number"
                min={5}
                max={60}
                aria-label="Target talk time minutes"
                className="input tabular"
                style={{ width: 68, padding: '4px 6px' }}
                value={targetMinutes}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val) && val > 0) {
                    updateSettings({ targetTalkMinutes: val });
                  }
                }}
              />
            </label>
          }
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <span className="tabular" style={{ fontSize: '1.35rem', fontWeight: 700, color: isOverTarget ? TOPIC_COLORS['Pollution/health'] : TOPIC_COLORS.Chemicals }}>
              {formatMinutesReadable(totalMinutes)} / {targetMinutes}m 00s
            </span>
            <span className="muted tabular" style={{ fontSize: '0.8125rem' }}>
              {talkPct}% of target
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={Math.round(totalMinutes * 10) / 10}
            aria-valuemin={0}
            aria-valuemax={targetMinutes}
            aria-label="Talk time progress bar"
            style={{
              height: 12,
              width: '100%',
              background: '#E2E6EE',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${talkPct}%`,
                height: '100%',
                background: isOverTarget ? TOPIC_COLORS['Pollution/health'] : TOPIC_COLORS['E-waste'],
              }}
            />
          </div>
        </Card>

        <Card
          title="Faculty feedback checklist"
          subtitle={`${feedbackDone} of ${feedbackChecklist.length} completed (${feedbackPct}%)`}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {feedbackChecklist.map((item) => (
              <label
                key={item.id}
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
                  checked={item.done}
                  onChange={() => toggleFeedbackItem(item.id)}
                />
                <span style={{ textDecoration: item.done ? 'line-through' : 'none' }}>
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </Card>
      </div>

      {/* 3-column Kanban */}
      <div className="grid3" style={{ alignItems: 'start' }}>
        {COLUMNS.map((col) => {
          const colSlides = slides
            .filter((s) => s.column === col)
            .sort((a, b) => a.order - b.order);

          return (
            <div
              key={col}
              data-kanban-col={col}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(col)}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E6EE',
                borderRadius: 8,
                padding: 12,
                minHeight: 280,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h3>{col}</h3>
                <span className="badge tabular">{colSlides.length}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {colSlides.map((slide) => {
                  const words = countWords(slide.speakerNotes);
                  const mins = calcReadingTimeMinutes(words, SCENARIO_CONSTANTS.readingWpm);
                  return (
                    <div
                      key={slide.id}
                      draggable
                      data-slide-id={slide.id}
                      onDragStart={() => setDraggingId(slide.id)}
                      onDragEnd={() => setDraggingId(null)}
                      style={{
                        padding: 10,
                        border: '1px solid #E2E6EE',
                        borderRadius: 6,
                        background: draggingId === slide.id ? '#EEF4FC' : '#F8FAFC',
                        cursor: 'grab',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                        <strong style={{ fontSize: '0.875rem' }}>
                          {slide.order}. {slide.title}
                        </strong>
                        <button
                          type="button"
                          className="btn btnSmall"
                          aria-label={`Edit notes for ${slide.title}`}
                          onClick={() => setEditingSlideId(slide.id)}
                        >
                          <FileEdit size={12} />
                        </button>
                      </div>

                      <div className="muted tabular" style={{ fontSize: '0.75rem', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Clock size={12} />
                        <span>
                          {words} words · {formatMinutesReadable(mins)}
                        </span>
                      </div>

                      <div style={{ marginTop: 8 }}>
                        <select
                          aria-label={`Move slide ${slide.title} column`}
                          className="select"
                          style={{ padding: '3px 6px', fontSize: '0.75rem' }}
                          value={slide.column}
                          onChange={(e) => moveSlide(slide.id, e.target.value as SlideColumn)}
                        >
                          {COLUMNS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Speaker notes drawer */}
      <Drawer
        open={Boolean(editingSlide)}
        title={editingSlide ? `Slide ${editingSlide.order}: ${editingSlide.title}` : 'Speaker notes'}
        onClose={() => setEditingSlideId(null)}
      >
        {editingSlide ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="tabular muted" style={{ fontSize: '0.8125rem' }}>
              Word count: <strong>{countWords(editingSlide.speakerNotes)}</strong> · Est. speaking
              time:{' '}
              <strong>
                {formatMinutesReadable(
                  calcReadingTimeMinutes(
                    countWords(editingSlide.speakerNotes),
                    SCENARIO_CONSTANTS.readingWpm
                  )
                )}
              </strong>{' '}
              ({SCENARIO_CONSTANTS.readingWpm} wpm)
            </div>

            <label>
              Column status
              <select
                className="select"
                value={editingSlide.column}
                onChange={(e) =>
                  moveSlide(editingSlide.id, e.target.value as SlideColumn)
                }
              >
                {COLUMNS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Speaker notes
              <textarea
                className="textarea"
                style={{ minHeight: 220 }}
                value={editingSlide.speakerNotes}
                onChange={(e) => updateSlideNotes(editingSlide.id, e.target.value)}
              />
            </label>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
