import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

const tagVariants = cva(
  'inline-flex items-center justify-center rounded-full font-medium transition-all',
  {
    variants: {
      variant: {
        default: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
        primary: 'bg-primary-100 text-primary-900 hover:bg-primary-200',
        secondary: 'bg-secondary-100 text-secondary-900 hover:bg-secondary-200',
        success: 'bg-green-100 text-green-900 hover:bg-green-200',
        warning: 'bg-yellow-100 text-yellow-900 hover:bg-yellow-200',
        destructive: 'bg-destructive-100 text-destructive-900 hover:bg-destructive-200',
        outline: 'border-2 border-gray-300 bg-transparent hover:bg-gray-50',
      },
      size: {
        sm: 'h-5 px-2 text-xs',
        md: 'h-6 px-3 text-sm',
        lg: 'h-8 px-4 text-base',
      },
      removable: {
        true: 'pr-1',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {
  leftIcon?: React.ReactNode
  onRemove?: () => void
}

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant, size, leftIcon, onRemove, children, ...props }, ref) => {
    return (
      <span
        className={cn(tagVariants({ variant, size, removable: !!onRemove }), className)}
        ref={ref}
        {...props}
      >
        {leftIcon && <span className="mr-1">{leftIcon}</span>}
        {children}
        {onRemove && (
          <button
            type="button"
            className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-offset-1"
            onClick={onRemove}
            aria-label="Remove"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3 w-3"
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        )}
      </span>
    )
  }
)

Tag.displayName = 'Tag'

export const Chip = Tag
