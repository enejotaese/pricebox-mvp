/**
 * CLAY BUTTON COMPONENT
 * Botón con estilo Claymorphism
 * Acepta todas las variantes (primary, secondary, ghost, destructive)
 */

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const clayButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 ease-in-out rounded-[var(--radius-lg)] focus-ring',
  {
    variants: {
      variant: {
        primary: `
          bg-gradient-to-r from-purple-500 to-pink-500
          hover:from-purple-600 hover:to-pink-600
          active:shadow-none
          text-white
          shadow-[var(--clay-shadow-sm)]
          hover:shadow-[var(--clay-shadow)]
          hover:translate-y-[-2px]
          active:shadow-[var(--clay-shadow-inset)]
          active:translate-y-0
          disabled:opacity-50
          disabled:cursor-not-allowed
          disabled:hover:shadow-[var(--clay-shadow-sm)]
          disabled:hover:translate-y-0
        `,
        secondary: `
          border-2 border-gray-300
          bg-white
          hover:bg-gray-50
          active:shadow-none
          text-gray-700
          shadow-[var(--clay-shadow-sm)]
          hover:shadow-[var(--clay-shadow)]
          hover:translate-y-[-2px]
          active:shadow-[var(--clay-shadow-inset)]
          active:translate-y-0
          disabled:opacity-50
          disabled:cursor-not-allowed
          disabled:hover:bg-white
          disabled:hover:shadow-[var(--clay-shadow-sm)]
          disabled:hover:translate-y-0
        `,
        ghost: `
          bg-transparent
          hover:bg-gray-100
          active:bg-gray-200
          text-gray-700
          rounded-[var(--radius-md)]
          transition-colors duration-200
          disabled:opacity-50
          disabled:cursor-not-allowed
        `,
        destructive: `
          border-2 border-red-300
          bg-white
          hover:bg-red-50
          active:shadow-none
          text-red-600
          shadow-[var(--clay-shadow-sm)]
          hover:shadow-[var(--clay-shadow)]
          hover:translate-y-[-2px]
          active:shadow-[var(--clay-shadow-inset)]
          active:translate-y-0
          disabled:opacity-50
          disabled:cursor-not-allowed
          disabled:hover:bg-white
          disabled:hover:shadow-[var(--clay-shadow-sm)]
          disabled:hover:translate-y-0
        `,
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-10 px-6 text-base',
        lg: 'h-12 px-8 text-base',
        xl: 'h-14 px-8 text-lg font-bold',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ClayButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof clayButtonVariants> {
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const ClayButton = React.forwardRef<HTMLButtonElement, ClayButtonProps>(
  (
    {
      className,
      variant,
      size,
      isLoading,
      disabled,
      icon,
      iconPosition = 'left',
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        className={cn(clayButtonVariants({ variant, size }), className)}
        disabled={isDisabled}
        ref={ref}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {children}
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && icon}
            {children}
            {icon && iconPosition === 'right' && icon}
          </>
        )}
      </button>
    );
  }
);

ClayButton.displayName = 'ClayButton';

export { ClayButton, clayButtonVariants };
