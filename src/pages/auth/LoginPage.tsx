import type { SubmitEventHandler } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

import { login } from '../../api/authApi.ts';
import type { LoginResponse } from '../../types/auth.ts';
import { usePageTitle } from '../../hook/usePageTitle.ts';

import Button from '../../components/Button/Button.tsx';
import Input from '../../components/Input/Input.tsx';
import PasswordInput from '../../components/PasswordInput/PasswordInput.tsx';

import styles from './AuthPage.module.scss';
import Typography from '../../components/Typography/Typography.tsx';

type LoginPageProps = {
  onLogin: (result: LoginResponse) => void;
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  usePageTitle('Вход');

  const handleLogin: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');
    if (typeof email === 'string' && typeof password === 'string') {
      setError(null);
      try {
        setIsSubmitting(true);
        const result = await login({ email, password });
        onLogin(result);
        navigate('/requests', { replace: true });
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Не удалось войти. Попробуйте ещё раз.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <>
      <main className={`container ${styles.page}`}>
        <div className={styles.card}>
          <Typography as="h1" variant="title" className={styles.title}>
            Вход
          </Typography>
          <Typography as="p" variant="body" className={styles.description}>
            Войдите, чтобы работать с заявками.
          </Typography>

          <form className={styles.form} onSubmit={handleLogin}>
            <div className={styles.field}>
              <label htmlFor="login-email">Электронная почта</label>
              <Input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="login-password">Пароль</label>
              <PasswordInput id="login-password" autoComplete="current-password" />
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Входим...' : 'Войти'}
            </Button>
          </form>
          {error && (
            <Typography as="p" variant="small" className={styles.error} role="alert">
              {error}
            </Typography>
          )}

          <Typography as="p" variant="small" className={styles.footer} role="alert">
            Нет аккаунта?{' '}
            <Link className={styles.link} to="/register">
              Зарегистрироваться
            </Link>
          </Typography>
        </div>
      </main>
    </>
  );
}
