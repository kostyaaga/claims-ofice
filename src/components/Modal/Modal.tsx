import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import styles from './Modal.module.scss';
import Typography from '../Typography/Typography.tsx';

type ModalProps = {
  title: string;
  children: ReactNode;
  onClose?: () => void;
};

export default function Modal({ title, children, onClose }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const opener = document.activeElement;
    dialog.showModal();

    return () => {
      dialog.close();

      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
    >
      <Typography as="h2" variant="sectionTitle" id={titleId} className={styles.title}>
        {title}
      </Typography>
      {children}
    </dialog>
  );
}
