import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

const typographyVariants = cva('', {
  variants: {
    variant: {
      h1: 'text-4xl font-bold tracking-tight lg:text-5xl',
      h2: 'text-3xl font-semibold tracking-tight lg:text-4xl',
      h3: 'text-2xl font-semibold tracking-tight',
      h4: 'text-xl font-semibold tracking-tight',
      h5: 'text-lg font-semibold',
      h6: 'text-base font-semibold',
      body1: 'text-base',
      body2: 'text-sm',
      caption: 'text-xs',
      overline: 'text-xs uppercase tracking-wider font-medium',
      subtitle1: 'text-base font-medium',
      subtitle2: 'text-sm font-medium',
    },
    color: {
      primary: 'text-primary-600',
      secondary: 'text-secondary-600',
      default: 'text-gray-900',
      muted: 'text-gray-500',
      error: 'text-destructive-600',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
      justify: 'text-justify',
    },
  },
  defaultVariants: {
    variant: 'body1',
    color: 'default',
    align: 'left',
  },
})

export interface TypographyProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof typographyVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label'
  children: React.ReactNode
}

export const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant, color, align, as, children, ...props }, ref) => {
    const Component = as || 'p'
    
    return React.createElement(
      Component,
      {
        className: cn(typographyVariants({ variant, color, align }), className),
        ref,
        ...props,
      },
      children
    )
  }
)

Typography.displayName = 'Typography'
