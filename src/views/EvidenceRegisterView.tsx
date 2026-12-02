import { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckSquare,
  Download,
  Edit3,
  ExternalLink,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { Card } from '../components/Card';
import { DataTable, type DataTableColumn } from '../components/DataTable';
import { DerivedBadge } from '../components/DerivedBadge';
import { Modal } from '../components/Modal';
import {
  DOMAIN_TEXT_COLORS,
  TOPIC_COLORS,
  type DomainKey,
  type EvidenceRecord,
  type EvidenceType,
} from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import { toCsvString, triggerFileDownload } from '../utils/calculations';

interface EvidenceFormState {
  metric: string;
  value: string;
  unit: string;
  year: string;
  region: string;
  domain: DomainKey;
  source: string;
  url: string;
  type: EvidenceType;
  formula: string;
  verified: boolean;
  notes: string;
}

const EMPTY_EVIDENCE: EvidenceFormState = {
  metric: '',
  value: '',
  unit: '',
  year: String(new Date().getFullYear()),
  region: 'Global',
  domain: 'Chemicals',
  source: '',
  url: '',
  type: 'Published',
  formula: '',
  verified: true,
  notes: '',
};

const DOMAINS: ('All' | DomainKey)[] = [
  'All',
  'Chemicals',
  'Pollution/health',
  'Waste',
  'E-waste',
  'Governance',
  'Ethics',
];

export function EvidenceRegisterView() {
  const evidence = useEthicsStore((s) => s.evidence);
  const regionFilter = useEthicsStore((s) => s.regionFilter);
  const yearFilter = useEthicsStore((s) => s.yearFilter);
  const addEvidence = useEthicsStore((s) => s.addEvidence);
  const updateEvidence = useEthicsStore((s) => s.updateEvidence);
  const deleteEvidence = useEthicsStore((s) => s.deleteEvidence);
  const bulkVerifyEvidence = useEthicsStore((s) => s.bulkVerifyEvidence);
  const importEvidenceRows = useEthicsStore((s) => s.importEvidenceRows);
  const pushToast = useEthicsStore((s) => s.pushToast);

  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState<'All' | DomainKey>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | EvidenceType>('All');
  const [sortKey, setSortKey] = useState<string>('domain');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<EvidenceFormState>(EMPTY_EVIDENCE);
  const [formError, setFormError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const qualityIssues = evidence.filter(
    (e) => !e.verified || e.source.trim().length === 0
  );

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = evidence.filter((e) => {
      if (domainFilter !== 'All' && e.domain !== domainFilter) return false;
      if (typeFilter !== 'All' && e.type !== typeFilter) return false;
      if (regionFilter !== 'All' && e.region !== regionFilter) return false;
      if (yearFilter !== 'All' && String(e.year) !== yearFilter) return false;
      if (
        q &&
        !e.metric.toLowerCase().includes(q) &&
        !e.source.toLowerCase().includes(q) &&
        !e.notes.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'metric':
          cmp = a.metric.localeCompare(b.metric);
          break;
        case 'value':
          cmp = a.value - b.value;
          break;
        case 'year':
          cmp = a.year - b.year;
          break;
        case 'source':
          cmp = a.source.localeCompare(b.source);
          break;
        case 'type':
          cmp = a.type.localeCompare(b.type);
          break;
        default:
          cmp = a.domain.localeCompare(b.domain) || a.metric.localeCompare(b.metric);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [evidence, domainFilter, typeFilter, regionFilter, yearFilter, search, sortKey, sortDir]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((p) => (p === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_EVIDENCE);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (row: EvidenceRecord) => {
    setEditingId(row.id);
    setForm({
      metric: row.metric,
      value: String(row.value),
      unit: row.unit,
      year: String(row.year),
      region: row.region,
      domain: row.domain,
      source: row.source,
      url: row.url,
      type: row.type,
      formula: row.formula ?? '',
      verified: row.verified,
      notes: row.notes,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericVal = Number(form.value);
    const numericYear = Number(form.year);
    if (!form.metric.trim() || Number.isNaN(numericVal) || Number.isNaN(numericYear)) {
      setFormError('Metric name, numeric value, and numeric year are required.');
      return;
    }

    const payload = {
      metric: form.metric.trim(),
      value: numericVal,
      unit: form.unit.trim() || 'units',
      year: numericYear,
      region: form.region.trim() || 'Global',
      domain: form.domain,
      source: form.source.trim(),
      url: form.url.trim(),
      type: form.type,
      formula: form.type === 'Derived' ? form.formula.trim() : undefined,
      verified: form.verified,
      notes: form.notes.trim(),
    };

    if (editingId) {
      updateEvidence(editingId, payload);
    } else {
      addEvidence(payload);
    }
    setModalOpen(false);
  };

  const handleExportCsv = () => {
    const csv = toCsvString(
      ['id', 'metric', 'value', 'unit', 'year', 'region', 'domain', 'source', 'url', 'type', 'formula', 'verified', 'notes'],
      filteredAndSorted.map((r) => [
        r.id,
        r.metric,
        r.value,
        r.unit,
        r.year,
        r.region,
        r.domain,
        r.source,
        r.url,
        r.type,
        r.formula ?? '',
        r.verified,
        r.notes,
      ])
    );
    triggerFileDownload('evidence-register.csv', csv, 'text/csv;charset=utf-8;');
    pushToast({ message: 'Exported Evidence Register CSV', tone: 'success' });
  };

  const handleExportJson = () => {
    triggerFileDownload(
      'evidence-register.json',
      JSON.stringify(evidence, null, 2),
      'application/json'
    );
    pushToast({ message: 'Exported Evidence Register JSON', tone: 'success' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (file.name.endsWith('.json')) {
        const parsed = JSON.parse(text) as EvidenceRecord[];
        if (Array.isArray(parsed)) {
          importEvidenceRows(parsed);
        }
      } else {
        const lines = text.split(/\r?\n/).filter(Boolean);
        const rows: EvidenceRecord[] = lines.slice(1).map((line, idx) => {
          const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
          return {
            id: cols[0] || `imp-${Date.now()}-${idx}`,
            metric: cols[1] || `Imported metric ${idx + 1}`,
            value: Number(cols[2]) || 0,
            unit: cols[3] || 'units',
            year: Number(cols[4]) || 2024,
            region: cols[5] || 'Global',
            domain: (cols[6] as DomainKey) || 'Chemicals',
            source: cols[7] || '',
            url: cols[8] || '',
            type: cols[9] === 'Derived' ? 'Derived' : 'Published',
            formula: cols[10] || undefined,
            verified: cols[11] === 'true',
            notes: cols[12] || '',
          };
        });
        importEvidenceRows(rows);
      }
    } catch {
      pushToast({ message: 'Import failed: check JSON or CSV format', tone: 'warning' });
    }
    e.target.value = '';
  };

  const columns: DataTableColumn<EvidenceRecord>[] = [
    {
      key: 'select',
      header: 'Sel',
      render: (row) => (
        <input
          type="checkbox"
          aria-label={`Select ${row.metric}`}
          checked={selectedIds.includes(row.id)}
          onChange={() => toggleSelect(row.id)}
        />
      ),
    },
    {
      key: 'metric',
      header: 'Metric',
      sortable: true,
      render: (row) => (
        <div>
          <strong>{row.metric}</strong>
          <div style={{ fontSize: '0.7rem', color: DOMAIN_TEXT_COLORS[row.domain], fontWeight: 600 }}>
            {row.domain} · {row.region}
          </div>
        </div>
      ),
    },
    {
      key: 'value',
      header: 'Value',
      sortable: true,
      render: (row) => (
        <input
          type="number"
          step="any"
          aria-label={`Inline value for ${row.metric}`}
          className="input tabular"
          style={{ width: 92, padding: '4px 6px' }}
          value={row.value}
          onChange={(e) => {
            const num = Number(e.target.value);
            if (!Number.isNaN(num)) updateEvidence(row.id, { value: num });
          }}
        />
      ),
    },
    { key: 'unit', header: 'Unit', render: (row) => row.unit },
    { key: 'year', header: 'Year', sortable: true, render: (row) => row.year },
    {
      key: 'source',
      header: 'Source',
      sortable: true,
      render: (row) => (row.source ? row.source : <span style={{ color: '#B91C1C' }}>Missing source</span>),
    },
    {
      key: 'url',
      header: 'URL',
      render: (row) =>
        row.url ? (
          <a href={row.url} target="_blank" rel="noreferrer" aria-label={`Open source URL for ${row.metric}`}>
            <ExternalLink size={14} color="#1F5FBF" />
          </a>
        ) : (
          '—'
        ),
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (row) =>
        row.type === 'Derived' ? (
          <DerivedBadge formula={row.formula} />
        ) : (
          <span className="badge">Published</span>
        ),
    },
    {
      key: 'verified',
      header: 'Verified',
      render: (row) => (
        <input
          type="checkbox"
          aria-label={`Verified flag for ${row.metric}`}
          checked={row.verified}
          onChange={(e) => updateEvidence(row.id, { verified: e.target.checked })}
        />
      ),
    },
    {
      key: 'notes',
      header: 'Notes',
      render: (row) => (
        <span className="muted" style={{ fontSize: '0.75rem' }}>
          {row.notes || '—'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            type="button"
            className="btn btnSmall"
            aria-label={`Edit ${row.metric}`}
            onClick={() => openEdit(row)}
          >
            <Edit3 size={13} />
          </button>
          <button
            type="button"
            className="btn btnSmall btnDanger"
            aria-label={`Delete ${row.metric}`}
            onClick={() => deleteEvidence(row.id)}
          >
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Evidence Register</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            Single source of truth for all dashboard metrics ({evidence.length} total rows). Editing
            any value updates all charts and KPIs immediately.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
          <button type="button" className="btn" onClick={() => fileInputRef.current?.click()}>
            <Upload size={14} />
            Import CSV/JSON
          </button>
          <button type="button" className="btn" onClick={handleExportCsv}>
            <Download size={14} />
            CSV
          </button>
          <button type="button" className="btn" onClick={handleExportJson}>
            <Download size={14} />
            JSON
          </button>
          <button type="button" className="btn btnPrimary" onClick={openAdd}>
            <Plus size={14} />
            Add metric
          </button>
        </div>
      </div>

      {qualityIssues.length > 0 ? (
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
          <AlertCircle size={16} color="#9A5B00" />
          <span>
            <strong>Data quality notice:</strong> {qualityIssues.length} row(s) are unverified or
            missing a source citation.
          </span>
        </div>
      ) : null}

      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <input
            type="text"
            className="input"
            style={{ flex: '1 1 220px' }}
            placeholder="Search metrics, sources, or notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search evidence register"
          />

          <select
            aria-label="Filter by domain"
            className="select"
            style={{ width: 'auto' }}
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value as 'All' | DomainKey)}
          >
            {DOMAINS.map((d) => (
              <option key={d} value={d}>
                Domain: {d}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by type"
            className="select"
            style={{ width: 'auto' }}
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'All' | EvidenceType)}
          >
            <option value="All">Type: All</option>
            <option value="Published">Published</option>
            <option value="Derived">Derived</option>
          </select>

          {selectedIds.length > 0 ? (
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn btnSmall"
                onClick={() => bulkVerifyEvidence(selectedIds, true)}
              >
                <CheckSquare size={13} />
                Verify ({selectedIds.length})
              </button>
              <button
                type="button"
                className="btn btnSmall"
                onClick={() => bulkVerifyEvidence(selectedIds, false)}
              >
                Unverify ({selectedIds.length})
              </button>
            </div>
          ) : null}
        </div>
      </Card>

      <DataTable
        rows={filteredAndSorted}
        columns={columns}
        rowKey={(r) => r.id}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={handleSort}
        emptyAction={
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSearch('');
              setDomainFilter('All');
              setTypeFilter('All');
            }}
          >
            Reset table filters
          </button>
        }
      />

      <Modal
        open={modalOpen}
        title={editingId ? 'Edit evidence record' : 'Add evidence record'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {formError ? <div style={{ color: '#B91C1C', fontWeight: 600 }}>{formError}</div> : null}
          <label>
            Metric *
            <input
              type="text"
              className="input"
              value={form.metric}
              onChange={(e) => setForm({ ...form, metric: e.target.value })}
            />
          </label>
          <div className="grid3">
            <label>
              Value *
              <input
                type="number"
                step="any"
                className="input"
                value={form.value}
                onChange={(e) => setForm({ ...form, value: e.target.value })}
              />
            </label>
            <label>
              Unit
              <input
                type="text"
                className="input"
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
              />
            </label>
            <label>
              Year *
              <input
                type="number"
                className="input"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </label>
          </div>
          <div className="grid3">
            <label>
              Domain
              <select
                className="select"
                value={form.domain}
                onChange={(e) => setForm({ ...form, domain: e.target.value as DomainKey })}
              >
                {DOMAINS.filter((d) => d !== 'All').map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Region
              <input
                type="text"
                className="input"
                value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value })}
              />
            </label>
            <label>
              Type
              <select
                className="select"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as EvidenceType })}
              >
                <option value="Published">Published</option>
                <option value="Derived">Derived</option>
              </select>
            </label>
          </div>
          {form.type === 'Derived' ? (
            <label>
              Derivation formula
              <input
                type="text"
                className="input"
                placeholder="e.g. 2 x 2017 value"
                value={form.formula}
                onChange={(e) => setForm({ ...form, formula: e.target.value })}
              />
            </label>
          ) : null}
          <div className="grid2">
            <label>
              Source
              <input
                type="text"
                className="input"
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
              />
            </label>
            <label>
              URL
              <input
                type="url"
                className="input"
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
              />
            </label>
          </div>
          <label>
            Notes
            <textarea
              className="textarea"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <input
              type="checkbox"
              checked={form.verified}
              onChange={(e) => setForm({ ...form, verified: e.target.checked })}
            />
            <span>Mark as verified</span>
          </label>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
            <button type="button" className="btn" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btnPrimary">
              {editingId ? 'Save changes' : 'Add metric'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
