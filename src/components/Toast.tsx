import { RotateCcw, X } from 'lucide-react';
import { useEthicsStore } from '../store/useEthicsStore';
import styles from './Toast.module.css';

export function ToastContainer() {
  const toasts = useEthicsStore((s) => s.toasts);
  const dismissToast = useEthicsStore((s) => s.dismissToast);
  const undoLastDelete = useEthicsStore((s) => s.undoLastDelete);

  if (toasts.length === 0) return null;

  return (
    <div className={`${styles.container} no-print`} aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${styles.toast} ${
            toast.tone === 'success'
              ? styles.toastSuccess
              : toast.tone === 'warning'
                ? styles.toastWarning
                : ''
          }`}
        >
          <span>{toast.message}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {toast.canUndo ? (
              <button
                type="button"
                className="btn btnSmall"
                onClick={() => {
                  undoLastDelete();
                  dismissToast(toast.id);
                }}
              >
                <RotateCcw size={13} />
                Undo
              </button>
            ) : null}
            <button
              type="button"
              className="btn btnSmall"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(toast.id)}
            >
              <X size={13} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
