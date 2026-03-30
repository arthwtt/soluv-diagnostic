import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './Button';

interface CardProps {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ selected, onClick, children, className }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'relative flex min-h-20 items-center rounded-[1.4rem] border p-4 text-left font-sans transition-all duration-200',
        selected
          ? 'border-purple-core bg-purple-core/10'
          : 'border-white/10 bg-white/[0.03] hover:border-white/16 hover:bg-white/[0.05]',
        className
      )}
    >
      <div
        className={cn(
          'mr-3 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border transition-colors',
          selected ? 'border-purple-core bg-purple-core text-white' : 'border-white/24 bg-transparent'
        )}
      >
        {selected && (
          <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </motion.svg>
        )}
      </div>
      <div className="flex-1 text-sm font-medium text-text-primary sm:text-base">{children}</div>
    </motion.button>
  );
};
