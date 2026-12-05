import styles from './Loader.module.scss';

type LoaderProps = {
  label?: string;
};

export default function Loader({ label = 'Загрузка' }: LoaderProps) {
  return (
    <div className={styles.loader} role="status" aria-label={label}>
      <span className={styles.spinner} aria-hidden="true">
        <span className={styles.ring} />
        <span className={styles.dot} />
      </span>
    </div>
  );
}
