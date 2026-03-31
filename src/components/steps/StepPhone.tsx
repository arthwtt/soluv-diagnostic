import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDiagnosticoStore } from '../../store/useDiagnosticoStore';
import { Button } from '../ui/Button';
import { PhoneInput } from '../ui/PhoneInput';

const schema = z.object({
  whatsapp: z.string().min(14, 'Insira um número válido com DDD. Ex.: (11) 99999-9999'),
});

type FormValues = z.infer<typeof schema>;

export const StepPhone = () => {
  const { formData, setFormData, nextStep, prevStep } = useDiagnosticoStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { whatsapp: formData.whatsapp },
  });

  const onSubmit = (data: FormValues) => {
    setFormData(data);
    nextStep();
  };

  return (
    <div className="mx-auto w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-8">
      <div className="mb-8 text-center">
        <div className="mb-3 text-[0.72rem] uppercase tracking-[0.3em] text-text-muted">Pergunta 2</div>
        <h2 className="text-2xl font-display font-semibold text-white sm:text-3xl">Qual é o seu WhatsApp com DDD?</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <Controller
          name="whatsapp"
          control={control}
          render={({ field }) => (
            <PhoneInput label="WhatsApp" placeholder="(11) 99999-9999" error={errors.whatsapp?.message} {...field} autoFocus />
          )}
        />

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
