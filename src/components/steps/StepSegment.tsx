import React from 'react';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const options = [
  { id: '1', label: 'B2B / Serviços empresariais' },
  { id: '2', label: 'Varejo / E-commerce' },
  { id: '3', label: 'Saúde / Bem-estar' },
  { id: '4', label: 'Construção / Imóveis' },
  { id: '5', label: 'Educação / Infoprodutos' },
  { id: '6', label: 'Outros' },
];

export const StepSegment = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();
  const [selected, setSelected] = React.useState(formData.segmento);
  const [error, setError] = React.useState('');

  const handleNext = () => {
    if (!selected) {
      setError('Selecione seu segmento.');
      return;
    }
    setFormData({ segmento: selected });
    nextStep();
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 5</div>
        <h2 className="text-2xl font-display font-semibold text-white sm:text-3xl">Qual é o segmento do seu negócio?</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {options.map((opt) => (
          <Card
            key={opt.id}
            selected={selected === opt.label}
            onClick={() => {
              setSelected(opt.label);
              setError('');
            }}
          >
            {opt.label}
          </Card>
        ))}
      </div>

      {error && <p className="mt-6 text-center text-sm text-red-accent">{error}</p>}

      <div className="mx-auto mt-8 flex max-w-xl justify-between gap-4">
        <Button variant="outline" type="button" onClick={prevStep} className="flex-1">
          Voltar
        </Button>
        <Button type="button" onClick={handleNext} className="flex-1">
          Próximo
        </Button>
      </div>
    </div>
  );
};
