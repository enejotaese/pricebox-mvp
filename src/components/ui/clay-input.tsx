/**
 * COMPONENTE: Clay Input
 * Input con soporte para iconos integrados
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface ClayInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  error?: string;
}

export const ClayInput = React.forwardRef<
  HTMLInputElement,
  ClayInputProps
>(
  (
    {
      label,
      hint,
      icon,
      iconPosition = 'left',
      error,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    // Calcular padding dinámico basado en si hay icono
    const hasPaddingLeft = icon && iconPosition === 'left';
    const hasPaddingRight = icon && iconPosition === 'right';

    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="block text-sm font-semibold text-gray-800">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative w-full">
          {/* INPUT CON PADDING EXTRA PARA EL ICONO */}
          <input
            ref={ref}
            disabled={disabled}
            className={cn(
              // Base styles
              'w-full py-3 text-base bg-white border-none rounded-xl',
              'transition-all duration-300',
              'focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-purple-500',
              'placeholder:text-gray-400',
              // Padding: siempre 16px, pero más si hay icono
              hasPaddingLeft ? 'pl-12 pr-4' : 'px-4',
              hasPaddingRight ? 'pr-12 pl-4' : 'px-4',
              // Error styling
              error && 'ring-2 ring-red-500 focus:ring-red-500',
              // Disabled state
              disabled && 'opacity-50 cursor-not-allowed',
              className
            )}
            style={{
              boxShadow:
                '4px 4px 8px rgba(163, 177, 198, 0.25), -4px -4px 8px rgba(255, 255, 255, 0.7)',
            }}
            {...props}
          />

          {/* ICONO IZQUIERDA - FLOTANTE */}
          {icon && iconPosition === 'left' && (
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 flex items-center justify-center pointer-events-none">
              {icon}
            </span>
          )}

          {/* ICONO DERECHA - FLOTANTE */}
          {icon && iconPosition === 'right' && (
            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 flex items-center justify-center pointer-events-none">
              {icon}
            </span>
          )}
        </div>

        {/* HINT O ERROR */}
        {hint && !error && (
          <p className="text-xs text-gray-500">{hint}</p>
        )}

        {error && (
          <p className="text-xs text-red-600 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

ClayInput.displayName = 'ClayInput';
