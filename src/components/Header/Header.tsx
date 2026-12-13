import { Link } from 'react-router';

import Button from '../Button/Button.tsx';

import styles from './Header.module.scss';
import Typography from '../Typography/Typography.tsx';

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
            <Typography as="span" variant="stateTitle" className={styles.title}>
              Бюро заявок
            </Typography>
          </Link>

          <span className={styles.divider} aria-hidden="true" />
          <Typography as="span" variant="small" className={styles.subtitle}>
            Внутренняя поддержка
          </Typography>
        </div>

        {userName && (
          <div className={styles.userActions}>
            <span className={styles.userIcon} aria-hidden="true" />
            <Typography as="span" variant="small" className={styles.userName}>
              {userName}
            </Typography>
            <Button variant="secondary" onClick={onLogout}>
              Выйти
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
