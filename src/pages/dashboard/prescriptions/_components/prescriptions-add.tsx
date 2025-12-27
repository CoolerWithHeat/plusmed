import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { Button } from "@/components/ui/button";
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

const schema = z.object({
  name: z.string().min(1),
  diagnoz: z.string().min(1),
});

type FormValues = z.infer<typeof schema>;

export default function PrescriptionsAdd() {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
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
          className="!bg-transparent text-primary font-semibold text-sm hover:text-red-600"
        >
          {t("dashboard.prescriptions.prescriptionsForm.newButton")}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>
              {t("dashboard.prescriptions.prescriptionsForm.title")}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name-1">
                {t("dashboard.prescriptions.prescriptionsForm.doctorNameLabel")}
              </Label>
              <Input
                {...register("name")}
                className={`${errors.name ? "border-red-500" : ""}`}
                id="name-1"
                name="name"
                placeholder={t(
                  "dashboard.prescriptions.prescriptionsForm.doctorNamePlaceholder"
                )}
              />
              {errors.name && (
                <p className="text-sm text-primary">
                  {t("dashboard.prescriptions.errors.pres.name")}
                </p>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="name-2">
                {t("dashboard.prescriptions.prescriptionsForm.diagnosisLabel")}
              </Label>
              <Input
                {...register("diagnoz")}
                className={`${errors.diagnoz ? "border-red-500" : ""}`}
                placeholder={t(
                  "dashboard.prescriptions.prescriptionsForm.diagnosisPlaceholder"
                )}
              />
              {errors.diagnoz && (
                <p className="text-sm text-primary">
                  {t("dashboard.prescriptions.errors.pres.diagnosis")}
                </p>
              )}
            </div>
          </div>

          <DialogFooter>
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
