import { Link } from 'react-router';
import Button from '../components/Button/Button.tsx';
import Header from '../components/Header/Header.tsx';
import PasswordInput from '../components/PasswordInput/PasswordInput.tsx';
import styles from './AuthPage.module.scss';

export default function RegisterPage() {
  return (
    <>
      <Header />

      <main className={`container ${styles.page}`}>
        <div className={styles.card}>
          <h1 className={styles.title}>Регистрация</h1>
          <p className={styles.description}>Создайте аккаунт для работы с заявками.</p>

          <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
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

            <Button type="submit">Создать аккаунт</Button>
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
