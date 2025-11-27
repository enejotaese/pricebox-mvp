/**
 * CLAY CARD COMPONENT
 * Card base con estilo Claymorphism
 * Acepta variantes para diferentes usos
 */

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const clayCardVariants = cva(
  'rounded-[var(--radius-lg)] transition-all duration-300 bg-white',
  {
    variants: {
      variant: {
        default: `
          shadow-[var(--clay-shadow)]
          hover:shadow-[var(--clay-shadow-lg)]
          hover:translate-y-[-2px]
        `,
        interactive: `
          shadow-[var(--clay-shadow)]
          hover:shadow-[var(--clay-shadow-lg)]
          hover:translate-y-[-2px]
          cursor-pointer
          active:shadow-[var(--clay-shadow-inset)]
          active:translate-y-0
        `,
        metric: `
          shadow-[var(--clay-shadow)]
          hover:shadow-[var(--clay-shadow-lg)]
          hover:translate-y-[-2px]
        `,
        gradient: `
          shadow-[var(--clay-shadow)]
          hover:shadow-[var(--clay-shadow-lg)]
          hover:translate-y-[-2px]
        `,
        flat: `
          border border-gray-200
          shadow-[var(--clay-shadow-sm)]
        `,
        inset: `
          shadow-[var(--clay-shadow-inset)]
          bg-gradient-to-br from-white to-gray-50
        `,
      },
      isSelected: {
        true: `
          ring-2 ring-offset-0 ring-purple-500
          shadow-[var(--clay-shadow-lg)]
        `,
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      isSelected: false,
    },
  }
);

export interface ClayCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof clayCardVariants> {
  children: React.ReactNode;
  gradient?: string;
}

const ClayCard = React.forwardRef<HTMLDivElement, ClayCardProps>(
  ({ className, variant, isSelected, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(clayCardVariants({ variant, isSelected }), className)}
      {...props}
    >
      {children}
    </div>
  )
);

ClayCard.displayName = 'ClayCard';

// Subcomponentes útiles
const ClayCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('pb-4 border-b border-gray-200', className)} {...props} />
  )
);
ClayCardHeader.displayName = 'ClayCardHeader';

const ClayCardBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('py-4', className)} {...props} />
  )
);
ClayCardBody.displayName = 'ClayCardBody';

const ClayCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('pt-4 border-t border-gray-200', className)} {...props} />
  )
);
ClayCardFooter.displayName = 'ClayCardFooter';

const ClayCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-xl font-semibold text-gray-900', className)}
    {...props}
  />
));
ClayCardTitle.displayName = 'ClayCardTitle';

const ClayCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-gray-600 mt-2', className)}
    {...props}
  />
));
ClayCardDescription.displayName = 'ClayCardDescription';

export { ClayCard, ClayCardHeader, ClayCardBody, ClayCardFooter, ClayCardTitle, ClayCardDescription, clayCardVariants };
