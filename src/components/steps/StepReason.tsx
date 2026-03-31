import React from 'react';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const options = [
  { id: '1', label: 'Quero aumentar minhas vendas rapidamente' },
  { id: '2', label: 'Tenho curiosidade sobre IA aplicada ao comercial' },
  { id: '3', label: 'Meu time comercial não está performando' },
  { id: '4', label: 'Perdi vendas por falta de follow-up' },
  { id: '5', label: 'Não tenho tempo para gerenciar o time' },
  { id: '6', label: 'Recebi indicação da Soluv.IA' },
];

export const StepReason = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();
  const [selected, setSelected] = React.useState<string[]>(formData.motivos_contato || []);
  const [error, setError] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const toggleSelection = (label: string) => {
    setError('');
    setSelected((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]));
  };

  const handleNext = async () => {
    if (selected.length === 0) {
      setError('Selecione pelo menos um motivo.');
      return;
    }

    setIsSubmitting(true);
    setFormData({ motivos_contato: selected });

    try {
      const payload = {
        ...formData,
        motivos_contato: selected,
        data_envio: new Date().toISOString(),
        origem: 'bio-instagram',
      };

      const webhookUrl =
        import.meta.env.VITE_WEBHOOK_URL ||
        'https://webhook.soluv.com.br/webhook/de15c92f-b363-41c0-ad40-90bf3924dd7e';

      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('Falha no webhook');
      }

      setIsSubmitting(false);
      nextStep();
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro ao enviar. Tente novamente.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 8</div>
        <h2 className="text-2xl font-display font-semibold text-white sm:text-3xl">
          Por que você decidiu buscar a Soluv.IA agora?
        </h2>
        <p className="mt-2 text-sm text-text-muted">Selecione todos os motivos que se aplicam.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {options.map((opt) => (
          <Card key={opt.id} selected={selected.includes(opt.label)} onClick={() => toggleSelection(opt.label)}>
            {opt.label}
          </Card>
        ))}
      </div>

      {error && <p className="mt-6 text-center text-sm text-red-accent">{error}</p>}

      <div className="mx-auto mt-8 flex max-w-xl justify-between gap-4">
        <Button variant="outline" type="button" onClick={prevStep} disabled={isSubmitting} className="flex-1">
          Voltar
        </Button>
        <Button type="button" onClick={handleNext} isLoading={isSubmitting} variant="primary" className="flex-1">
          Enviar meu diagnóstico
        </Button>
      </div>
    </div>
  );
};
