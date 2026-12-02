import Button from '../Button/Button.tsx';
import styles from './Header.module.scss';

type HeaderProps = {
  userName?: string;
};

export default function Header({ userName }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon} aria-hidden="true" />
            <span className={styles.title}>Бюро заявок</span>
          </div>

          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.subtitle}>Внутренняя поддержка</span>
        </div>

        {userName && (
          <div className={styles.userActions}>
            <span className={styles.userIcon} aria-hidden="true" />
            <span className={styles.userName}>{userName}</span>
            <Button variant="secondary">Выйти</Button>
          </div>
        )}
      </div>
    </header>
  );
}
