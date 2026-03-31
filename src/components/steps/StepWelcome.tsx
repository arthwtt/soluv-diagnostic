import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';
import { Button } from '../ui/Button';
import { SoluvLogo } from '../ui/SoluvLogo';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';

export const StepWelcome = () => {
  const nextStep = useDiagnosticoStore((state) => state.nextStep);

  return (
    <div className="mx-auto flex min-h-[78vh] w-full max-w-4xl items-center justify-center px-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] px-5 py-8 backdrop-blur-xl sm:px-10 sm:py-12"
      >
        <div className="mx-auto max-w-3xl text-center">
          <SoluvLogo className="mb-8" showSubtitle={false} />

          <div className="mx-auto mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[0.72rem] uppercase tracking-[0.3em] text-text-secondary">
            Diagnóstico comercial
          </div>

          <h1 className="mb-5 text-4xl font-bold leading-tight text-text-primary sm:text-5xl">
            Seu comercial está pronto para escalar com <span className="text-gradient">mais previsibilidade</span>?
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
            Responda a 8 perguntas objetivas e receba um diagnóstico da sua operação comercial para identificar gargalos, follow-up e origem dos clientes.
          </p>

          <div className="flex flex-col items-center gap-4">
            <Button onClick={nextStep} variant="primary" className="w-full sm:w-auto sm:min-w-72 px-8 py-4 text-base sm:text-lg">
              Começar diagnóstico
            </Button>

            <div className="flex items-center gap-2 text-sm text-text-muted">
              <Clock3 size={14} />
              <span>Leva cerca de 2 minutos</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
