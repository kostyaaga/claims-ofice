import { Link } from 'react-router';

import Button from '../Button/Button.tsx';

import styles from './Header.module.scss';

type HeaderProps = {
  userName?: string;
  onLogout?: () => void;
};

export default function Header({ userName, onLogout }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link to="/requests" className={styles.logo}>
            <span className={styles.logoIcon} aria-hidden="true" />
            <span className={styles.title}>Бюро заявок</span>
          </Link>

          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.subtitle}>Внутренняя поддержка</span>
        </div>

        {userName && (
          <div className={styles.userActions}>
            <span className={styles.userIcon} aria-hidden="true" />
            <span className={styles.userName}>{userName}</span>
            <Button variant="secondary" onClick={onLogout}>
              Выйти
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
