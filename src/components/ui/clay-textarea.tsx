/**
 * CLAY TEXTAREA COMPONENT
 * Textarea con estilo Claymorphism inset
 * Compatible con React Hook Form
 */

import React from 'react';
import { cn } from '@/lib/utils';

export interface ClayTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  hint?: string;
  label?: string;
  charLimit?: number;
}

const ClayTextarea = React.forwardRef<HTMLTextAreaElement, ClayTextareaProps>(
  ({ className, error, hint, label, charLimit, ...props }, ref) => {
    const [charCount, setCharCount] = React.useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharCount(e.target.value.length);
      props.onChange?.(e);
    };

    return (
      <div className="w-full">
        {label && (
          <label className={cn('block text-sm font-semibold text-gray-900 mb-2', error && 'text-red-600')}>
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <textarea
          className={cn(
            'clay-input w-full px-4 py-3 text-base rounded-[var(--radius-md)]',
            'bg-white border-none resize-none',
            'focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-purple-500',
            'disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50',
            'transition-all duration-200',
            'shadow-[var(--clay-shadow-inset)]',
            'font-sans leading-relaxed',
            error && 'ring-2 ring-red-500 focus:ring-red-500',
            'min-h-[120px]',
            className
          )}
          ref={ref}
          onChange={handleChange}
          {...props}
        />

        <div className="flex justify-between items-center mt-2">
          <div>
            {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
            {error && <p className="text-xs text-red-600">{error}</p>}
          </div>

          {charLimit && (
            <p className={cn('text-xs', charCount > charLimit ? 'text-red-600 font-semibold' : 'text-gray-500')}>
              {charCount}/{charLimit}
            </p>
          )}
        </div>
      </div>
    );
  }
);

ClayTextarea.displayName = 'ClayTextarea';

export { ClayTextarea };
