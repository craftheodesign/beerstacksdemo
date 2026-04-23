import { type ReactNode } from 'react'
interface Option<T extends string> {
  value: T
  label: ReactNode
}

interface Props<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  size?: 'sm' | 'md'
  className?: string
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  size = 'md',
  className = '',
}: Props<T>) {
  return (
    <div className={['seg', className].filter(Boolean).join(' ')}>
      {options.map(option => {
        const active = option.value === value

        return (
          <button
            key={option.value}
            type="button"
            className={active ? 'on' : ''}
            onClick={() => onChange(option.value)}
            style={size === 'sm' ? { height: 28, fontSize: 12 } : undefined}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
