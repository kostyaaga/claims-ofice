import { Link } from 'react-router';
import Button from '../components/Button/Button.tsx';
import Header from '../components/Header/Header.tsx';
import PasswordInput from '../components/PasswordInput/PasswordInput.tsx';
import styles from './AuthPage.module.scss';

export default function LoginPage() {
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
              <PasswordInput id="login-password" autoComplete="current-password" />
            </div>

            <Button type="submit">Войти</Button>
          </form>

          <p className={styles.footer}>
            Нет аккаунта?{' '}
            <Link className={styles.link} to="/register">
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
