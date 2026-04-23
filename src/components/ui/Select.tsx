import { type ReactNode, type SelectHTMLAttributes, useId } from 'react'
import { cn } from './cn'

interface Option {
  value: string
  label: ReactNode
}

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  hint?: string
  error?: string
  options?: Option[]
  containerClassName?: string
}

export function Select({
  label,
  hint,
  error,
  options,
  className = '',
  containerClassName = '',
  children,
  id,
  ...rest
}: Props) {
  const fallbackId = useId()
  const selectId = id ?? fallbackId
  const message = error ?? hint

  return (
    <div className={cn('flex flex-col', containerClassName)}>
      {label && (
        <label htmlFor={selectId} className="mb-1.5 text-[12px] font-semibold text-[var(--fg-subtle)]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'h-10 w-full rounded-[var(--r)] border border-[var(--stroke-neutral)] bg-[var(--bg)] px-3 text-[14px] text-[var(--fg)] outline-none transition-colors',
          error && 'border-[var(--red-700)] text-[var(--red-700)]',
          className,
        )}
        {...rest}
      >
        {options?.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        )) ?? children}
      </select>
      {message && (
        <div className={cn('mt-1.5 text-[12px]', error ? 'text-[var(--red-700)]' : 'text-[var(--fg-subtle)]')}>
          {message}
        </div>
      )}
    </div>
  )
}
