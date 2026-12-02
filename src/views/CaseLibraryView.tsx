import { useMemo, useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { ETHICAL_PRINCIPLES, type CaseRecord } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';

interface CaseFormState {
  title: string;
  year: string;
  location: string;
  summary: string;
  keyFigures: string;
  lesson: string;
  linkedPrinciple: string;
  source: string;
  tagsText: string;
}

const EMPTY_CASE: CaseFormState = {
  title: '',
  year: '',
  location: '',
  summary: '',
  keyFigures: '',
  lesson: '',
  linkedPrinciple: ETHICAL_PRINCIPLES[0].title,
  source: '',
  tagsText: '',
};

export function CaseLibraryView() {
  const cases = useEthicsStore((s) => s.cases);
  const addCase = useEthicsStore((s) => s.addCase);
  const updateCase = useEthicsStore((s) => s.updateCase);
  const deleteCase = useEthicsStore((s) => s.deleteCase);

  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CaseFormState>(EMPTY_CASE);
  const [formError, setFormError] = useState('');

  const allTags = useMemo(() => {
    const set = new Set<string>();
    cases.forEach((c) => c.tags.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [cases]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases.filter((c) => {
      const matchesTag = selectedTag === 'All' || c.tags.includes(selectedTag);
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.lesson.toLowerCase().includes(q);
      return matchesTag && matchesSearch;
    });
  }, [cases, search, selectedTag]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_CASE);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (c: CaseRecord) => {
    setEditingId(c.id);
    setForm({
      title: c.title,
      year: c.year,
      location: c.location,
      summary: c.summary,
      keyFigures: c.keyFigures,
      lesson: c.lesson,
      linkedPrinciple: c.linkedPrinciple,
      source: c.source,
      tagsText: c.tags.join(', '),
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.year.trim() || !form.location.trim()) {
      setFormError('Title, year, and location are required.');
      return;
    }
    const tags = form.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      year: form.year.trim(),
      location: form.location.trim(),
      summary: form.summary.trim(),
      keyFigures: form.keyFigures.trim(),
      lesson: form.lesson.trim(),
      linkedPrinciple: form.linkedPrinciple,
      source: form.source.trim() || 'User entry',
      tags: tags.length > 0 ? tags : ['Case study'],
      timeline: editingId
        ? cases.find((c) => c.id === editingId)?.timeline ?? []
        : [{ year: form.year.trim(), event: form.summary.trim() || form.title.trim() }],
    };

    if (editingId) {
      updateCase(editingId, payload);
    } else {
      addCase(payload);
    }
    setModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Case Library</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            Historical industrial disasters and engineering accountability records (full CRUD).
          </p>
        </div>
        <button type="button" className="btn btnPrimary" onClick={openAdd}>
          <Plus size={15} />
          Add case
        </button>
      </div>

      {/* Filter & search */}
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <input
            type="text"
            className="input"
            style={{ flex: '1 1 240px' }}
            placeholder="Search cases by title, location, summary, or lesson..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search case library"
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`btn btnSmall ${selectedTag === tag ? 'btnPrimary' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <div style={{ textAlign: 'center', padding: 24 }}>
            <p className="muted">No case studies match your search or tag filter.</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setSearch('');
                setSelectedTag('All');
              }}
            >
              Clear filters
            </button>
          </div>
        </Card>
      ) : (
        <div className="grid2">
          {filtered.map((c) => (
            <Card
              key={c.id}
              title={c.title}
              subtitle={`${c.year} · ${c.location}`}
              headerRight={
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btnSmall"
                    aria-label={`Edit ${c.title}`}
                    onClick={() => openEdit(c)}
                  >
                    <Edit3 size={13} />
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btnSmall btnDanger"
                    aria-label={`Delete ${c.title}`}
                    onClick={() => deleteCase(c.id)}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              }
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                <span className="badge" style={{ borderColor: '#334E68', color: '#334E68' }}>
                  {c.linkedPrinciple}
                </span>
                {c.tags.map((tag) => (
                  <span key={tag} className="badge">
                    {tag}
                  </span>
                ))}
              </div>

              <p>{c.summary}</p>

              <div style={{ padding: 10, borderRadius: 6, background: '#F8FAFC', border: '1px solid #E2E6EE', marginBottom: 10 }}>
                <div style={{ fontWeight: 600, fontSize: '0.75rem', color: '#5B6475' }}>Key figures</div>
                <div style={{ fontSize: '0.8125rem' }}>{c.keyFigures}</div>
              </div>

              {c.timeline.length > 0 ? (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.75rem', color: '#5B6475', marginBottom: 4 }}>
                    Timeline
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8125rem' }}>
                    {c.timeline.map((step, i) => (
                      <li key={i}>
                        <strong>{step.year}:</strong> {step.event}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <p style={{ fontSize: '0.8125rem', marginBottom: 6 }}>
                <strong>Ethical lesson:</strong> {c.lesson}
              </p>
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                Source: {c.source}
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        title={editingId ? 'Edit case study' : 'Add case study'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {formError ? (
            <div style={{ color: '#B91C1C', fontSize: '0.8125rem', fontWeight: 600 }}>
              {formError}
            </div>
          ) : null}
          <label>
            Title *
            <input
              type="text"
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>
          <div className="grid2">
            <label>
              Year *
              <input
                type="text"
                className="input"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </label>
            <label>
              Location *
              <input
                type="text"
                className="input"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </label>
          </div>
          <label>
            Summary
            <textarea
              className="textarea"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
            />
          </label>
          <label>
            Key figures
            <textarea
              className="textarea"
              value={form.keyFigures}
              onChange={(e) => setForm({ ...form, keyFigures: e.target.value })}
            />
          </label>
          <label>
            Ethical lesson
            <input
              type="text"
              className="input"
              value={form.lesson}
              onChange={(e) => setForm({ ...form, lesson: e.target.value })}
            />
          </label>
          <div className="grid2">
            <label>
              Linked principle
              <select
                className="select"
                value={form.linkedPrinciple}
                onChange={(e) => setForm({ ...form, linkedPrinciple: e.target.value })}
              >
                {ETHICAL_PRINCIPLES.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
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
            Tags (comma-separated)
            <input
              type="text"
              className="input"
              placeholder="e.g. Safety systems, Treaty"
              value={form.tagsText}
              onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
            />
          </label>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
            <button type="button" className="btn" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btnPrimary">
              {editingId ? 'Save changes' : 'Create case'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
