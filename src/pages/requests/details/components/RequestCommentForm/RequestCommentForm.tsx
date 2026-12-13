import type { SubmitEventHandler } from 'react';

import Button from '../../../../../components/Button/Button.tsx';
import Typography from '../../../../../components/Typography/Typography.tsx';

import styles from './RequestCommentForm.module.scss';

type RequestCommentFormProps = {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  isSending: boolean;
  error: string | null;
};

export default function RequestCommentForm({
  onSubmit,
  isSending,
  error,
}: RequestCommentFormProps) {
  return (
    <form className={styles.commentForm} onSubmit={onSubmit}>
      <label htmlFor="new-comment">Новый комментарий</label>
      <textarea
        id="new-comment"
        name="comment"
        rows={2}
        placeholder="Напишите комментарий"
        disabled={isSending}
        maxLength={500}
      />
      <Button type="submit" disabled={isSending}>
        {isSending ? 'Отправляем…' : 'Отправить'}
      </Button>
      {error && (
        <Typography as="p" variant="small" className={styles.commentError} role="alert">
          {error}
        </Typography>
      )}
    </form>
  );
}
