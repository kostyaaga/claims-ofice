import type { ComponentPropsWithoutRef } from 'react';
import styles from './Input.module.scss';

type InputProps = ComponentPropsWithoutRef<'input'>;

export default function Input({ className, ...props }: InputProps) {
  return <input {...props} className={[styles.input, className].filter(Boolean).join(' ')} />;
}
