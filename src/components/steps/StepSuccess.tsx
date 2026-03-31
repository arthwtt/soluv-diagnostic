import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { SoluvLogo } from '../ui/SoluvLogo';

export const StepSuccess = () => {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl items-center justify-center px-4">
      <div className="w-full rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 text-center backdrop-blur-xl sm:p-10">
        <SoluvLogo compact className="mb-8" />

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-white/12 bg-white/[0.05]"
        >
          <CheckCircle2 size={58} className="text-red-accent" />
        </motion.div>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-3xl font-display font-bold text-white"
        >
          Diagnóstico recebido com sucesso
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mb-8 max-w-xl text-lg leading-8 text-text-secondary"
        >
          Nossa equipe vai analisar seu perfil e entrar em contato via WhatsApp em breve.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto w-full max-w-md border-t border-white/10 pt-6"
        >
          <p className="mb-6 text-sm text-text-muted">
            Enquanto isso, acompanhe a Soluv.IA no Instagram para conteúdos sobre IA aplicada a vendas.
          </p>

          <a href="https://instagram.com/soluv_ia" target="_blank" rel="noopener noreferrer" className="block w-full">
            <Button variant="secondary" className="w-full">
              Seguir @soluv_ia no Instagram
            </Button>
          </a>
        </motion.div>
      </div>
    </div>
  );
};
