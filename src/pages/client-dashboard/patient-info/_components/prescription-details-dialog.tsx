import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { IPrescription } from "@/types/_authenticated/patient";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  prescription: IPrescription;
}

export default function PrescriptionDetailsDialog({
  open,
  onClose,
  prescription,
}: Props) {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col p-0 rounded-sm">
        {/* Fixed header with custom styling */}
        <div className="sticky top-0 z-10 bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <DialogHeader className="p-0">
              <DialogTitle className="text-xl">
                {t("dashboard.prescriptions.full-prescription")}
              </DialogTitle>
            </DialogHeader>
            <button
              type="button"
              onClick={onClose}
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-auto px-6 py-4 space-y-4">
          {prescription.patientDrugPrescriptions.map((drug, idx) => (
            <div
              key={idx}
              className="border p-4 space-y-2"
            >
              <p className="font-semibold text-lg">{drug.drug_name}</p>

              <div className="grid grid-cols-2 text-sm gap-y-1">
                <span>{t("dashboard.prescriptions.duration")}:</span>
                <span className="font-semibold">
                  {drug.course_duration} {t("dashboard.prescriptions.days")}
                </span>

                <span>{t("dashboard.prescriptions.date")}:</span>
                <span className="font-semibold">{drug.start_date}</span>

                <span>{t("dashboard.prescriptions.times-per-day")}:</span>
                <span className="font-semibold">
                  {drug.number_of_take_times}
                </span>
              </div>

              <div>
                <p className="text-sm font-medium">
                  {t("dashboard.prescriptions.regime")}
                </p>
                <div className="text-sm font-semibold">
                  {drug.take_times.map((t, i) => (
                    <p key={i}>
                      {t.take_time} — {t.drug_dose}
                      {t.dose_unit}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}