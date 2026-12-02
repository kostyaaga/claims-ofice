import { Link } from 'react-router';

import { useState } from 'react';

import Button from '../components/Button/Button.tsx';
import Header from '../components/Header/Header.tsx';

import styles from './LoginPage.module.scss';

export default function LoginPage() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <>
      <Header />

      <main className={`container ${styles.page}`}>
        <div className={styles.card}>
          <h1 className={styles.title}>Вход</h1>
          <p className={styles.description}>Войдите, чтобы работать с заявками.</p>

          <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
            <div className={styles.field}>
              <label htmlFor="login-email">Электронная почта</label>
              <input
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
              <div className={styles.passwordControl}>
                <input
                  id="login-password"
                  name="password"
                  type={isPasswordVisible ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className={styles.passwordToggle}
                  aria-label="Показать пароль"
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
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
            </div>

            <Button type="submit">Войти</Button>
          </form>

          <p className={styles.footer}>
            Нет аккаунта?
            <Link className={styles.link} to="/register">
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
