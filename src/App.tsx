import { AnimatePresence, motion } from 'framer-motion';

import { BackgroundEffects } from './components/ui/BackgroundEffects';
import { ProgressBar } from './components/ui/ProgressBar';
import { SoluvLogo } from './components/ui/SoluvLogo';

import { useDiagnosticoStore } from './store/useDiagnosticoStore';

import { StepWelcome } from './components/steps/StepWelcome';
import { StepName } from './components/steps/StepName';
import { StepPhone } from './components/steps/StepPhone';
import { StepCompany } from './components/steps/StepCompany';
import { StepRevenue } from './components/steps/StepRevenue';
import { StepSegment } from './components/steps/StepSegment';
import { StepTeam } from './components/steps/StepTeam';
import { StepAttempt } from './components/steps/StepAttempt';
import { StepReason } from './components/steps/StepReason';
import { StepSuccess } from './components/steps/StepSuccess';

const steps = [
  <StepWelcome key="step_0" />,
  <StepName key="step_1" />,
  <StepPhone key="step_2" />,
  <StepCompany key="step_3" />,
  <StepRevenue key="step_4" />,
  <StepSegment key="step_5" />,
  <StepTeam key="step_6" />,
  <StepAttempt key="step_7" />,
  <StepReason key="step_8" />,
  <StepSuccess key="step_9" />,
];

function App() {
  const { currentStep, slideDirection } = useDiagnosticoStore();

  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.97,
    }),
  };

  const isFinalStep = currentStep === steps.length - 1;
  const showHeader = currentStep > 0 && !isFinalStep;

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-hidden font-sans">
      <BackgroundEffects />

      <div className="relative z-10 flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6 sm:py-8">
        {showHeader && (
          <motion.header
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-6 w-full max-w-4xl rounded-[1.75rem] border border-white/10 bg-white/[0.035] px-4 py-4 backdrop-blur-xl sm:px-5"
          >
            <SoluvLogo compact />
            <div className="mt-4">
              <ProgressBar currentStep={currentStep} totalSteps={8} />
            </div>
          </motion.header>
        )}

        <div className="flex flex-1 items-center justify-center">
          <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
            <motion.div
              key={currentStep}
              custom={slideDirection}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
              }}
              className="w-full"
            >
              {steps[currentStep]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default App;
