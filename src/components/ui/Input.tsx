import React from 'react';
import { cn } from './Button';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        {label && <label className="text-sm font-medium text-text-secondary font-sans">{label}</label>}
        <input 
          ref={ref} 
          className={cn(
            "w-full rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 font-sans text-text-primary outline-none transition-all placeholder:text-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
            "focus:border-white/22 focus:bg-white/[0.07] focus:ring-2 focus:ring-white/10",
            error && "border-red-accent focus:border-red-accent focus:ring-red-accent/30",
            className
          )}
          {...props} 
        />
        {error && <span className="text-xs text-red-accent font-sans mt-1">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
