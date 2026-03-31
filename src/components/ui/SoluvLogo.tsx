import React from 'react';
import { cn } from './Button';

interface SoluvLogoProps {
  compact?: boolean;
  className?: string;
  textClassName?: string;
}

export const SoluvLogo: React.FC<SoluvLogoProps> = ({
  compact = false,
  className,
  textClassName,
}) => {
  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      <div className={cn('leading-none', textClassName)}>
        <div className={cn('font-display font-bold tracking-[0.18em] text-white', compact ? 'text-lg' : 'text-2xl')}>
          SOLUV<span className="text-red-accent">.IA</span>
        </div>
        {!compact && (
          <div className="mt-1 text-[0.68rem] uppercase tracking-[0.28em] text-text-muted">
            Diagnostico comercial
          </div>
        )}
      </div>
    </div>
  );
};
