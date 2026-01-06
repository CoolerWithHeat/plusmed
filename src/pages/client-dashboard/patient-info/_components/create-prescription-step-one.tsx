import { useEffect } from "react";
import { Button } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { useTranslation } from "react-i18next";
import { useForm, Controller } from "react-hook-form";

type Inputs = {
  consultationDate: Date | null;
  diagnosis: string;
};

export default function CreatePrescriptionStepOne({
  initialData,
  onContinue,
  onCancel,
}: {
  initialData?: Inputs;
  onContinue: (data: Inputs) => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation();

  const { control, handleSubmit, watch, reset } = useForm<Inputs>({
    defaultValues: initialData ?? { consultationDate: null, diagnosis: "" },
  });

  // IMPORTANT: when parent provides new initialData (e.g., on "back"), reset the form
  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const consultationDate = watch("consultationDate");

  return (
    <form onSubmit={handleSubmit(onContinue)} className="space-y-5">
      {/* Consultation Date */}
      <div>
        <label className="text-sm font-medium">
          {t("dashboard.prescriptions.consultation-date")}
        </label>

        <Controller
          control={control}
          name="consultationDate"
          render={({ field }) => (
            <DatePicker
              className="mt-1 w-full"
              selected={field.value}
              variant='secondary'
              onSelect={(date) => field.onChange(date || null)}
              placeholderText={t("dashboard.prescriptions.select-date")}
            />
          )}
        />
      </div>

      {/* Diagnosis */}
      <div>
        <label className="text-sm font-medium">
          {t("dashboard.prescriptions.diagnosis")}
        </label>

        <Controller
          control={control}
          name="diagnosis"
          render={({ field }) => (
            <Textarea
              className="mt-1"
              value={field.value}
              onChange={field.onChange}
              placeholder={t("dashboard.prescriptions.diagnosis-placeholder")}
            />
          )}
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-red-600 hover:bg-red-700"
        disabled={!consultationDate}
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