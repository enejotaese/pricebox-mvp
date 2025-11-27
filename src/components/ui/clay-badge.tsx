/**
 * CLAY BADGE COMPONENT
 * Badge para estados, categorías y tags
 */

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

const clayBadgeVariants = cva(
  'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
  {
    variants: {
      variant: {
        success: 'clay-badge-success bg-gradient-to-r from-green-100 to-emerald-100 text-green-700',
        warning: 'clay-badge-warning bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700',
        danger: 'clay-badge-danger bg-gradient-to-r from-red-100 to-orange-100 text-red-700',
        info: 'clay-badge-info bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700',
        primary: 'clay-badge-primary bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700',
        secondary: 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700',
        outline: 'border border-current text-current bg-transparent',
      },
      size: {
        sm: 'text-xs px-2 py-1',
        md: 'text-sm px-3 py-1.5',
        lg: 'text-base px-4 py-2',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ClayBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof clayBadgeVariants> {
  icon?: React.ReactNode;
  onRemove?: () => void;
  removable?: boolean;
}

const ClayBadge = React.forwardRef<HTMLDivElement, ClayBadgeProps>(
  ({ className, variant, size, icon, onRemove, removable, children, ...props }, ref) => (
    <div ref={ref} className={cn(clayBadgeVariants({ variant, size }), className)} {...props}>
      {icon && <span className="inline-flex">{icon}</span>}
      <span>{children}</span>
      {removable && (
        <button
          onClick={onRemove}
          className="ml-1 hover:opacity-75 transition-opacity"
          aria-label="Remove badge"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  )
);

ClayBadge.displayName = 'ClayBadge';

export { ClayBadge, clayBadgeVariants };
