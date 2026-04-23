import { type InputHTMLAttributes, type ReactNode, useId } from 'react'
import { cn } from './cn'

export interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  containerClassName?: string
}

export function Input({
  label,
  hint,
  error,
  leadingIcon,
  trailingIcon,
  className = '',
  containerClassName = '',
  id,
  ...rest
}: Props) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  const message = error ?? hint

  return (
    <div className={cn('flex flex-col', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 text-[12px] font-semibold text-[var(--fg-subtle)]">
          {label}
        </label>
      )}
      <div className="relative">
        {leadingIcon && (
          <span className="pointer-events-none absolute left-[13px] top-1/2 -translate-y-1/2 text-[var(--fg-subtle)]">
            {leadingIcon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            'h-10 w-full rounded-[var(--r)] border border-[var(--stroke-neutral)] bg-[var(--bg)] text-[14px] text-[var(--fg)] outline-none transition-colors',
            'placeholder:text-[var(--fg-placeholder)]',
            leadingIcon ? 'pl-10' : 'px-3',
            trailingIcon ? 'pr-10' : '',
            error && 'border-[var(--red-700)] text-[var(--red-700)]',
            className,
          )}
          {...rest}
        />
        {trailingIcon && (
          <span className="absolute right-[13px] top-1/2 -translate-y-1/2 text-[var(--fg-subtle)]">
            {trailingIcon}
          </span>
        )}
      </div>
      {message && (
        <div className={cn('mt-1.5 text-[12px]', error ? 'text-[var(--red-700)]' : 'text-[var(--fg-subtle)]')}>
          {message}
        </div>
      )}
    </div>
  )
}
