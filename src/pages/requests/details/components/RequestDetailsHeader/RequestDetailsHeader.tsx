import Typography from '../../../../../components/Typography/Typography.tsx';
import Button from '../../../../../components/Button/Button.tsx';

import styles from './RequestDetailsHeader.module.scss';

type RequestDetailsHeaderProps = {
  ticketId: number;
  title: string;
  onEdit: () => void;
  onDelete: () => void;
};

export default function RequestDetailsHeader({
  ticketId,
  title,
  onEdit,
  onDelete,
}: RequestDetailsHeaderProps) {
  return (
    <div className={styles.pageHeading}>
      <div className={styles.headingText}>
        <Typography as="p" variant="small" className={styles.ticketNumber}>
          Заявка #{ticketId}
        </Typography>

        <Typography as="h1" variant="pageTitle" className={styles.title}>
          {title}
        </Typography>
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={() => onEdit()}>
          Редактировать
        </Button>
        <Button variant="danger" onClick={() => onDelete()}>
          Удалить
        </Button>
      </div>
    </div>
  );
}
