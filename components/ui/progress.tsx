import * as React from 'react'

import { cn } from '@/lib/utils'

function Progress({ className, value = 0, ...props }: React.ComponentProps<'div'> & { value?: number }) {
  const clampedValue = Math.max(0, Math.min(100, value))

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clampedValue}
      className={cn('relative h-2 overflow-hidden rounded-full bg-muted', className)}
      {...props}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary via-accent to-cyan-300 transition-all"
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  )
}

export { Progress }