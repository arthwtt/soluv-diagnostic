import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const percentage = Math.max(0, Math.min(100, (currentStep / Math.max(1, totalSteps)) * 100));

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.24em] text-text-muted">
        <span>Progresso do diagnóstico</span>
        <span>{percentage.toFixed(0)}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full border border-white/8 bg-white/[0.06]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-purple-core to-red-accent"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
};
