import { useState } from 'react';
import Input from '../Input/Input.tsx';
import styles from './PasswordInput.module.scss';

type PasswordInputProps = {
  id: string;
  autoComplete: 'current-password' | 'new-password';
  minLength?: number;
  maxLength?: number;
  describedBy?: string;
};

export default function PasswordInput({
  id,
  autoComplete,
  minLength,
  maxLength,
  describedBy,
}: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <div className={styles.control}>
      <Input
        id={id}
        name="password"
        type={isPasswordVisible ? 'text' : 'password'}
        autoComplete={autoComplete}
        minLength={minLength}
        maxLength={maxLength}
        aria-describedby={describedBy}
        required
      />

      <button
        type="button"
        className={styles.toggle}
        aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
        onClick={() => setIsPasswordVisible((visible) => !visible)}
      >
        <svg
          className={styles.eyeIcon}
          data-open={isPasswordVisible}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <g className={styles.eyeOpen}>
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
            <circle cx="12" cy="12" r="2.5" />
          </g>

          <g className={styles.eyeClosed}>
            <path d="M3 10c2 3 5.2 4.5 9 4.5s7-1.5 9-4.5" />
            <path d="m6 13-1.5 2M12 14.5V17m6-4 1.5 2" />
          </g>
        </svg>
      </button>
    </div>
  );
}
