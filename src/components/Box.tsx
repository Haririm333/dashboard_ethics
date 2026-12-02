import type { ReactNode } from 'react';

interface BoxProps {
  id?: string;
  className?: string;
  highlighted?: boolean;
  children: ReactNode;
}

export function Box({ id, className = '', highlighted = false, children }: BoxProps) {
  const classes = [
    'outlined-box',
    highlighted ? 'outlined-box--highlighted' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div id={id} className={classes}>
      {children}
    </div>
  );
}
