import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = z.object({
  nome: z.string().min(2, 'Por favor, insira o seu nome completo.'),
});

type FormValues = z.infer<typeof schema>;

export const StepName = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { nome: formData.nome },
  });

  const onSubmit = (data: FormValues) => {
    setFormData(data);
    nextStep();
  };

  return (
    <div className="mx-auto w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 1</div>
        <h2 className="text-2xl font-display font-semibold text-white sm:text-3xl">Qual e o seu nome?</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <Input label="Seu nome" placeholder="Digite seu nome completo" error={errors.nome?.message} {...register('nome')} autoFocus />

        <div className="mt-2 flex justify-between gap-4">
          <Button variant="outline" type="button" onClick={prevStep} className="flex-1">
            Voltar
          </Button>
          <Button type="submit" className="flex-1">
            Proximo
          </Button>
        </div>
      </form>
    </div>
  );
};
