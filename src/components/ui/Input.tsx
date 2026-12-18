'use client'

import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, id, ...props }, ref) => {
    const inputId = id || props.name
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="label-ae">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && <span className="absolute left-3.5 text-[var(--text-muted)]">{leftIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'input-ae',
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              error && 'border-red-500 focus:border-red-500',
              className
            )}
            {...props}
          />
          {rightIcon && <span className="absolute right-3.5 text-[var(--text-muted)]">{rightIcon}</span>}
        </div>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        {!error && helperText && <p className="mt-1 text-xs text-[var(--text-muted)]">{helperText}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
