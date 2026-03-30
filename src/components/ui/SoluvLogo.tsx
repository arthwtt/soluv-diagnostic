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
  const markSize = compact ? 'h-10 w-10 rounded-2xl' : 'h-14 w-14 rounded-[1.4rem]';
  const barSize = compact ? 'w-1.5' : 'w-2';

  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      <div className={cn('relative flex items-end justify-center overflow-hidden border border-white/12 bg-white/[0.04]', markSize)}>
        <div className={cn('mb-2 h-3 rounded-full bg-white', barSize)} />
        <div className={cn('mb-2 ml-1.5 h-5 rounded-full bg-purple-light', barSize)} />
        <div className={cn('mb-2 ml-1.5 h-7 rounded-full bg-red-accent', barSize)} />
      </div>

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
