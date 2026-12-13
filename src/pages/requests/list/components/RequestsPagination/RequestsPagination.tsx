import styles from './RequestsPagination.module.scss';

type RequestsPaginationProps = {
  page: number;
  pageCount: number;
  paginationText: string;
  onPageChange: (page: number) => void;
};

export default function RequestsPagination({
  page,
  pageCount,
  paginationText,
  onPageChange,
}: RequestsPaginationProps) {
  return (
    <nav className={styles.pagination} aria-label="Страницы списка заявок">
      <span>{paginationText}</span>

      <div className={styles.paginationControls}>
        <button
          type="button"
          className={styles.pageButton}
          aria-label="Предыдущая страница"
          onClick={() => {
            onPageChange(page - 1);
          }}
          disabled={page === 1}
        >
          ←
        </button>

        <span>
          {page} / {pageCount}
        </span>

        <button
          type="button"
          className={styles.pageButton}
          aria-label="Следующая страница"
          onClick={() => {
            onPageChange(page + 1);
          }}
          disabled={page >= (pageCount ?? 1)}
        >
          →
        </button>
      </div>
    </nav>
  );
}
