import React from 'react';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const followUpOptions = [
  'Planilha / controle manual',
  'WhatsApp sem processo definido',
  'CRM estruturado',
  'Não fazemos follow-up',
];

const clientSourceOptions = [
  'Indicação',
  'Instagram / Redes Sociais',
  'Prospecção ativa',
  'Google / Tráfego pago',
  'Outros',
];

export const StepAttempt = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();
  const [followUp, setFollowUp] = React.useState(formData.follow_up_processo);
  const [sources, setSources] = React.useState<string[]>(formData.origem_clientes || []);
  const [error, setError] = React.useState('');

  const toggleSource = (value: string) => {
    setError('');
    setSources((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  };

  const handleNext = () => {
    if (!followUp || sources.length === 0) {
      setError('Selecione uma opção em cada pergunta para continuar.');
      return;
    }

    setFormData({
      follow_up_processo: followUp,
      origem_clientes: sources,
    });
    nextStep();
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 7</div>
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">Como o comercial opera hoje?</h2>
      </div>

      <div className="grid gap-8">
        <section>
          <h3 className="mb-5 text-xl font-display font-semibold text-white">
            Pergunta A - Como seu time realiza o follow-up com leads hoje?
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {followUpOptions.map((option) => (
              <Card
                key={option}
                selected={followUp === option}
                onClick={() => {
                  setFollowUp(option);
                  setError('');
                }}
              >
                {option}
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-2 text-xl font-display font-semibold text-white">
            Pergunta B - Como os seus clientes são gerados hoje?
          </h3>
          <p className="mb-5 text-sm text-text-muted">Selecione todas as opções que se aplicam.</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {clientSourceOptions.map((option) => (
              <Card key={option} selected={sources.includes(option)} onClick={() => toggleSource(option)}>
                {option}
              </Card>
            ))}
          </div>
        </section>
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
