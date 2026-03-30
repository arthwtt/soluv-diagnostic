import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', className = '', isLoading, ...props }, ref) => {
    const baseClasses =
      'relative inline-flex min-h-12 items-center justify-center rounded-2xl border px-6 py-3 text-base font-semibold tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-200 disabled:cursor-not-allowed disabled:opacity-50';

    const variants = {
      primary: 'border-purple-core bg-purple-core text-white hover:bg-purple-light',
      secondary: 'border-white/12 bg-white/[0.05] text-text-primary hover:border-white/18 hover:bg-white/[0.08]',
      outline: 'border-white/14 bg-transparent text-text-primary hover:border-white/22 hover:bg-white/[0.04]',
      ghost: 'border-transparent bg-transparent text-text-primary hover:bg-white/[0.04]',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: props.disabled || isLoading ? 1 : 1.01 }}
        whileTap={{ scale: props.disabled || isLoading ? 1 : 0.985 }}
        className={cn(baseClasses, variants[variant], className)}
        disabled={props.disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="mr-2 h-5 w-5 animate-spin text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processando...
          </span>
        ) : (
          <span className="relative z-10 flex items-center justify-center">{children}</span>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
