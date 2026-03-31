import React from 'react';
import { cn } from './Button';

interface SoluvLogoProps {
  compact?: boolean;
  className?: string;
  textClassName?: string;
  showSubtitle?: boolean;
}

export const SoluvLogo: React.FC<SoluvLogoProps> = ({
  compact = false,
  className,
  textClassName,
  showSubtitle = true,
}) => {
  const markSize = compact ? 'h-10 max-w-28' : 'h-14 max-w-40';

  return (
    <div className={cn('flex flex-col items-center justify-center gap-2 text-center', className)}>
      <img
        src="/soluv-logo.png"
        alt="Logo da Soluv"
        className={cn('w-auto object-contain', markSize)}
      />

      {showSubtitle && (
        <div className={cn('leading-none', textClassName)}>
          <div className={cn('font-display font-bold uppercase tracking-[0.28em] text-text-muted', compact ? 'text-[0.68rem]' : 'text-[0.78rem]')}>
            Diagnóstico comercial
          </div>
        </div>
      )}
    </div>
  );
};
