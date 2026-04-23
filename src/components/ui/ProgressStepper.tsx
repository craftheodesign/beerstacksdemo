import { type ReactNode } from 'react'
import { IconCheck } from '../../icons'
import { cn } from './cn'

interface Props {
  steps: string[]
  activeIndex: number
  timestamps?: Array<ReactNode | undefined>
  className?: string
}

export function ProgressStepper({ steps, activeIndex, timestamps, className = '' }: Props) {
  const safeActiveIndex = Math.max(0, Math.min(activeIndex, steps.length - 1))
  const progress = steps.length > 1 ? (safeActiveIndex / (steps.length - 1)) * 100 : 0

  return (
    <div className={cn('timeline', className)}>
      <div className="timeline-bar">
        <div className="timeline-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      {steps.map((step, index) => {
        const done = index < safeActiveIndex
        const active = index === safeActiveIndex

        return (
          <div key={step} className={cn('timeline-step', done && 'done', active && 'active')}>
            <div className="dot">
              {done ? <IconCheck size={12} strokeWidth={3} /> : index + 1}
            </div>
            <div className="label">{step}</div>
            {timestamps?.[index] !== undefined && (
              <div className="ts">{timestamps[index]}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}
