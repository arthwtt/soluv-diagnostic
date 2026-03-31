import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Button, cn } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = z.object({
  empresa: z.string().min(2, 'O nome da empresa é obrigatório.'),
  gargalo: z.string().min(10, 'Descreva um pouco mais sobre o gargalo.'),
});

type FormValues = z.infer<typeof schema>;

export const StepCompany = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { empresa: formData.empresa, gargalo: formData.gargalo },
  });

  const gargaloValue = watch('gargalo') || '';

  const onSubmit = (data: FormValues) => {
    setFormData(data);
    nextStep();
  };

  return (
    <div className="mx-auto w-full max-w-3xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 3</div>
        <h2 className="text-2xl font-display font-semibold text-white sm:text-3xl">
          Qual é a sua empresa e qual é o maior gargalo comercial hoje?
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <Input
          label="Nome da empresa"
          placeholder="Ex.: Soluv Tecnologia"
          error={errors.empresa?.message}
          {...register('empresa')}
          autoFocus
        />

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-secondary font-sans">Descreva brevemente o principal gargalo</label>
          <textarea
            className={cn(
              'min-h-32 w-full rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 font-sans text-text-primary outline-none transition-all placeholder:text-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] resize-none',
              'focus:border-white/22 focus:bg-white/[0.07] focus:ring-2 focus:ring-white/10',
              errors.gargalo && 'border-red-accent focus:border-red-accent focus:ring-red-accent/30'
            )}
            maxLength={300}
            placeholder="Ex.: Perdemos leads por falta de follow-up rápido e pouca previsibilidade."
            {...register('gargalo')}
          />
          <div className="mt-1 flex justify-between">
            <span className="text-xs text-red-accent">{errors.gargalo?.message}</span>
            <span className="text-xs text-text-muted">{gargaloValue.length}/300</span>
          </div>
        </div>

        <div className="mt-2 flex justify-between gap-4">
          <Button variant="outline" type="button" onClick={prevStep} className="flex-1">
            Voltar
          </Button>
          <Button type="submit" className="flex-1">
            Próximo
          </Button>
        </div>
      </form>
    </div>
  );
};
