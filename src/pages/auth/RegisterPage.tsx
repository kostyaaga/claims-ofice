import { Link, useNavigate } from 'react-router';
import { type SubmitEventHandler, useState } from 'react';

import type { LoginResponse } from '../../types/auth.ts';
import { register } from '../../api/authApi.ts';

import Button from '../../components/Button/Button.tsx';
import PasswordInput from '../../components/PasswordInput/PasswordInput.tsx';

import styles from './AuthPage.module.scss';

type RegisterPageProps = {
  onLogin: (result: LoginResponse) => void;
};

export default function RegisterPage({ onLogin }: RegisterPageProps) {
  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    if (typeof name === 'string' && typeof email === 'string' && typeof password === 'string') {
      setError(null);
      setIsSubmitting(true);
      try {
        const result = await register({ name, email, password });
        onLogin(result);
        navigate('/requests', { replace: true });
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Не удалось зарегистрироваться.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <>
      <main className={`container ${styles.page}`}>
        <div className={styles.card}>
          <h1 className={styles.title}>Регистрация</h1>
          <p className={styles.description}>Создайте аккаунт для работы с заявками.</p>

          <form className={styles.form} onSubmit={handleRegister}>
            {/*TODO вынести input в отдельный компонент */}
            <div className={styles.field}>
              <label htmlFor="register-name">Имя</label>
              <input
                id="register-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Иван Петров"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="register-email">Электронная почта</label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="register-password">Пароль</label>
              <PasswordInput
                id="register-password"
                autoComplete="new-password"
                minLength={15}
                maxLength={128}
                describedBy="register-password-hint"
              />
              <p className={styles.hint} id="register-password-hint">
                От 15 до 128 символов
              </p>
            </div>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Создаём аккаунт…' : 'Создать аккаунт'}
            </Button>
          </form>

          <p className={styles.footer}>
            Уже есть аккаунт?{' '}
            <Link className={styles.link} to="/login">
              Войти
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
