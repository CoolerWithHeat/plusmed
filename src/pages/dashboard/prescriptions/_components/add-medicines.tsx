import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { useState } from "react";

const addMedicineSchema = z.object({
  name: z.string().min(1),
  dosage: z.number().min(1),
  time: z.string().min(1),
  date: z
    .date()
    .nullable()
    .refine((val) => val !== null, {
      message: "required",
    }),
});

type AddMedicineForm = z.infer<typeof addMedicineSchema>;

export default function AddMedicines() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<AddMedicineForm>({
    resolver: zodResolver(addMedicineSchema),
  });

  const selectedDate = watch("date");

  const onSubmit = (data: AddMedicineForm) => {
    console.log("FORM DATA:", data);
    reset();
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-none !bg-transparent text-primary font-semibold text-sm"
        >
          <Plus />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>
              {t("dashboard.prescriptions.prescriptionsForm.title")}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 ">
            <div className="grid gap-2">
              <Label>
                {t("dashboard.prescriptions.prescriptionsForm.medicineLabel")}
              </Label>

              <Input
                placeholder={t(
                  "dashboard.prescriptions.prescriptionsForm.medicinePlaceholder"
                )}
                {...register("name")}
                className={errors.name ? "border-red-500" : ""}
              />

              {errors.name && (
                <p className="text-xs text-red-500">
                  {t("dashboard.prescriptions.errors.med.name")}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label>
                {t("dashboard.prescriptions.prescriptionsForm.dosageLabel")}
              </Label>

              <NumberInput
                min={1}
                max={100}
                onValueChange={(value) =>
                  setValue("dosage", Number(value), {
                    shouldValidate: true,
                  })
                }
                className={errors.dosage ? "border-red-500" : ""}
                placeholder="пример: 2"
              />

              {errors.dosage && (
                <p className="text-xs text-red-500">
                  {t("dashboard.prescriptions.errors.med.dosage")}
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <div className="flex flex-col gap-2 ">
                <Label>
                  {t("dashboard.prescriptions.prescriptionsForm.timeLabel")}
                </Label>

                <Input
                  type="time"
                  {...register("time")}
                  className={` ${errors.time ? "border-red-500" : ""}`}
                />

                {errors.time && (
                  <p className="text-xs text-red-500">
                    {t("dashboard.prescriptions.errors.med.time")}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label>
                  {t(
                    "dashboard.prescriptions.prescriptionsForm.startDateLabel"
                  )}
                </Label>
                <DatePicker
                  selected={selectedDate}
                  onSelect={(date) =>
                    setValue("date", date as Date, { shouldValidate: true })
                  }
                  inputClassName={` px-2 py-1 rounded border ${
                    errors.time ? "border-red-500" : "border-gray-200"
                  } !bg-transparent focus:ring-0 focus:outline-none `}
                />

                {errors.date && (
                  <p className="text-xs text-red-500">
                    {t("dashboard.prescriptions.errors.med.date")}
                  </p>
                )}
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button variant="outline">
                {t("dashboard.prescriptions.prescriptionsForm.cancelButton")}
              </Button>
            </DialogClose>

            <Button type="submit">
              {t("dashboard.prescriptions.prescriptionsForm.saveButton")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
