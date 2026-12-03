import { Link } from 'react-router';
import styles from './NotFoundPage.module.scss';

export default function NotFoundPage() {
  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Страница не найдена</h1>
        <p className={styles.description}>Возможно, в адресе опечатка или ссылка устарела.</p>

        <Link to="/" className={styles.homeLink}>
          <span aria-hidden="true">←</span>
          На главную
        </Link>
      </div>
    </main>
  );
}
