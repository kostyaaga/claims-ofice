import { Link } from 'react-router';
import styles from './NotFoundPage.module.scss';
import Typography from '../../components/Typography/Typography';
import { usePageTitle } from '../../hook/usePageTitle.ts';

export default function NotFoundPage() {
  usePageTitle('Страница не найдена');
  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <Typography as="h1" variant="title" className={styles.title}>
          Страница не найдена
        </Typography>

        <Typography as="p" variant="body" className={styles.description}>
          Возможно, в адресе опечатка или ссылка устарела.
        </Typography>

        <Link to="/" className={styles.homeLink}>
          <span aria-hidden="true">←</span>
          На главную
        </Link>
      </div>
    </main>
  );
}
