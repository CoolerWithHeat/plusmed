import { useEffect, useMemo } from "react";
import { Button } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { useTranslation } from "react-i18next";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export default function CreatePrescriptionStepOne({
  initialData,
  onContinue,
  onCancel,
}: {
  initialData?: any;
  onContinue: (data: any) => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation();

  const prescriptionStepOneSchema = useMemo(
    () =>
      z.object({
        consultationDate: z.date({ message: t("dashboard.prescriptions.errors.consultation-date-required") }),
        diagnosis: z.string().min(1, t("dashboard.prescriptions.errors.diagnosis-required")),
      }),
    [t]
  );

  type Inputs = z.infer<typeof prescriptionStepOneSchema>;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(prescriptionStepOneSchema),
    defaultValues: initialData ?? { consultationDate: undefined as any, diagnosis: "" },
  });

  // IMPORTANT: when parent provides new initialData (e.g., on "back"), reset the form
  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onContinue)} className="space-y-5 py-6">
      {/* Consultation Date */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          {t("dashboard.prescriptions.consultation-date")}
        </label>

        <Controller
          control={control}
          name="consultationDate"
          render={({ field }) => (
            <DatePicker
              className="w-full shadow-none rounded-xl border-gray-200 dark:border-gray-600"
              selected={field.value}
              variant="secondary"
              onSelect={(date) => field.onChange(date || undefined)}
              placeholderText={t("dashboard.prescriptions.select-date")}
            />
          )}
        />
        {errors.consultationDate && (
          <p className="text-sm text-red-500">{errors.consultationDate.message}</p>
        )}
      </div>

      {/* Diagnosis */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          {t("dashboard.prescriptions.diagnosis")}
        </label>

        <Controller
          control={control}
          name="diagnosis"
          render={({ field }) => (
            <Textarea
              className="w-full min-h-[100px]"
              value={field.value}
              onChange={field.onChange}
              placeholder={t("dashboard.prescriptions.diagnosis-placeholder")}
            />
          )}
        />
        {errors.diagnosis && (
          <p className="text-sm text-red-500">{errors.diagnosis.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-6"
      >
        {t("common.continue")}
      </Button>

      <button
        type="button"
        onClick={onCancel}
        className="w-full text-center text-sm text-muted-foreground"
      >
        {t("common.cancel")}
      </button>
    </form>
  );
}