import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { ToastContext } from './ToastContext.ts';
import styles from './ToastProvider.module.scss';

type Toast = {
  kind: 'success' | 'error';
  message: string;
  dialog: HTMLDialogElement | null;
};

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);

  function showToast(kind: Toast['kind'], message: string) {
    const dialog =
      kind === 'error' ? document.querySelector<HTMLDialogElement>('dialog:modal') : null;

    setToast({ kind, message, dialog });
  }

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const container = toast?.dialog?.isConnected ? toast.dialog : document.body;

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast &&
        createPortal(
          <div className={styles.toast} data-kind={toast.kind}>
            <span role={toast.kind === 'error' ? 'alert' : 'status'}>{toast.message}</span>
            <button
              type="button"
              className={styles.close}
              aria-label="Закрыть уведомление"
              onClick={() => setToast(null)}
            >
              ×
            </button>
          </div>,
          container,
        )}
    </ToastContext.Provider>
  );
}
