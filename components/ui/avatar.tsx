import * as React from 'react'

import { cn } from '@/lib/utils'

function Avatar({ className, ...props }: React.ComponentProps<'span'>) {
  return <span className={cn('relative flex shrink-0 overflow-hidden rounded-full', className)} {...props} />
}

function AvatarImage({ className, src, alt, ...props }: React.ComponentProps<'span'> & { src: string; alt?: string }) {
  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt}
      className={cn('size-full bg-cover bg-center bg-no-repeat', className)}
      style={{ backgroundImage: `url(${src})` }}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn('flex size-full items-center justify-center bg-muted text-sm font-medium text-foreground', className)}
      {...props}
    />
  )
}

export { Avatar, AvatarFallback, AvatarImage }