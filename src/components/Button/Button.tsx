import type { ReactNode } from 'react';
import styles from './Button.module.scss';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  type?: 'button' | 'submit' | 'reset';
};

export default function Button({ children, variant = 'primary', type = 'button' }: ButtonProps) {
  return (
    <button type={type} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </button>
  );
}
