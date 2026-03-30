import { create } from 'zustand';

export interface DiagnosticoData {
  nome: string;
  whatsapp: string;
  empresa: string;
  gargalo: string;
  faturamento: string;
  segmento: string;
  time_comercial: string;
  follow_up_processo: string;
  origem_clientes: string[];
  motivos_contato: string[];
}

interface DiagnosticoStore {
  currentStep: number;
  totalSteps: number;
  slideDirection: number;
  formData: DiagnosticoData;
  setFormData: (data: Partial<DiagnosticoData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  reset: () => void;
}

const initialData: DiagnosticoData = {
  nome: '',
  whatsapp: '',
  empresa: '',
  gargalo: '',
  faturamento: '',
  segmento: '',
  time_comercial: '',
  follow_up_processo: '',
  origem_clientes: [],
  motivos_contato: [],
};

export const useDiagnosticoStore = create<DiagnosticoStore>((set, get) => ({
  currentStep: 0,
  totalSteps: 9,
  slideDirection: 1,
  formData: initialData,

  setFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),

  nextStep: () => {
    const { currentStep, totalSteps } = get();
    if (currentStep < totalSteps) {
      set({ currentStep: currentStep + 1, slideDirection: 1 });
    }
  },

  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1, slideDirection: -1 });
    }
  },

  setStep: (step: number) => {
    const { currentStep } = get();
    set({
      currentStep: step,
      slideDirection: step > currentStep ? 1 : -1,
    });
  },

  reset: () => set({ currentStep: 0, formData: initialData, slideDirection: 1 }),
}));
