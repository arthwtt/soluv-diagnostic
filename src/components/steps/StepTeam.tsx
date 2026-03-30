import React from 'react';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const options = [
  { id: '1', label: 'So eu mesmo' },
  { id: '2', label: '2 a 5 pessoas' },
  { id: '3', label: '6 a 15 pessoas' },
  { id: '4', label: 'Mais de 15 pessoas' },
];

export const StepTeam = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();
  const [selected, setSelected] = React.useState(formData.time_comercial);
  const [error, setError] = React.useState('');

  const handleNext = () => {
    if (!selected) {
      setError('Selecione o tamanho do seu time.');
      return;
    }
    setFormData({ time_comercial: selected });
    nextStep();
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 6</div>
        <h2 className="text-2xl font-display font-semibold text-white sm:text-3xl">
          Quantas pessoas atuam no seu time comercial?
        </h2>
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
          Proximo
        </Button>
      </div>
    </div>
  );
};
