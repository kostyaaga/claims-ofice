import type { AriaRole, ReactNode } from 'react';

import styles from './Typography.module.scss';

type TypographyProps = {
  id?: string;
  as: 'h1' | 'h2' | 'p' | 'span';
  variant: 'title' | 'body' | 'pageTitle' | 'stateTitle' | 'small' | 'sectionTitle';
  role?: AriaRole;
  children: ReactNode;
  className?: string;
};

export default function Typography({
  id,
  as,
  variant,
  role,
  children,
  className,
}: TypographyProps) {
  const Tag = as;
  const classes = [styles[variant], className].filter(Boolean).join(' ');

  return (
    <Tag id={id} className={classes} role={role}>
      {children}
    </Tag>
  );
}
