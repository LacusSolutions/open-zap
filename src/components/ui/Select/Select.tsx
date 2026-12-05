import { type ReactElement, type Ref, type SelectHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  ref?: Ref<HTMLSelectElement>;
}

export function Select({ className, children, ...props }: SelectProps): ReactElement {
  return (
    <select
      className={cn(
        'focus-ring w-full rounded-lg border bg-[var(--color-surface)] px-3 py-2 text-sm',
        'border-[var(--color-border)] text-[var(--color-text)]',
        'transition-colors focus:border-brand-500 cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
