import type { TicketComment } from '../../../../../types/ticket.ts';

import Typography from '../../../../../components/Typography/Typography.tsx';
import { formatCommentTime } from '../../../ticketLabels.ts';

import styles from './RequestCommentsList.module.scss';

type RequestCommentsListProps = {
  comments: TicketComment[];
};

function getInitials(author: string) {
  return author
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export default function RequestCommentsList({ comments }: RequestCommentsListProps) {
  return (
    <>
      <Typography as="h2" variant="sectionTitle" className={styles.panelTitle}>
        Комментарии <span className={styles.commentCount}>{comments.length}</span>
      </Typography>

      {comments.length > 0 ? (
        <ul className={styles.commentList}>
          {comments.map((comment) => (
            <li key={comment.id} className={styles.comment}>
              <span className={styles.avatar} aria-hidden="true">
                {getInitials(comment.author)}
              </span>

              <div className={styles.commentBody}>
                <div className={styles.commentMeta}>
                  <strong>{comment.author}</strong>
                  <time dateTime={comment.time}>{formatCommentTime(comment.time)}</time>
                </div>
                <Typography as="p" variant="body" className={styles.commentText}>
                  {comment.text}
                </Typography>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Typography as="p" variant="body" className={styles.emptyComments}>
          Комментариев пока нет
        </Typography>
      )}
    </>
  );
}
