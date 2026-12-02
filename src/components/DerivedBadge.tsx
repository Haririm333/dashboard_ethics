import { useState } from 'react';

interface DerivedBadgeProps {
  formula?: string;
  label?: string;
}

export function DerivedBadge({ formula, label = 'Derived*' }: DerivedBadgeProps) {
  const [open, setOpen] = useState(false);

  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type="button"
        className="badge"
        title={formula ? `Formula: ${formula}` : 'Derived value'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        style={{
          cursor: 'pointer',
          borderStyle: 'dashed',
          borderColor: '#1F5FBF',
          color: '#1F5FBF',
          background: '#F0F5FD',
        }}
      >
        {label}
      </button>
      {open && formula ? (
        <span
          role="note"
          style={{
            position: 'absolute',
            left: 0,
            top: 'calc(100% + 4px)',
            zIndex: 30,
            minWidth: 220,
            maxWidth: 300,
            padding: '8px 10px',
            background: '#FFFFFF',
            border: '1px solid #CBD2DF',
            borderRadius: 6,
            boxShadow: '0 2px 6px rgba(15, 23, 42, 0.12)',
            fontSize: '0.75rem',
            fontWeight: 400,
            color: '#1B2433',
          }}
        >
          <strong>Formula:</strong> {formula}
        </span>
      ) : null}
    </span>
  );
}
