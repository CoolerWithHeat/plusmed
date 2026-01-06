import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

export function NewPrescriptionCard({ onClick }: { onClick?: () => void }) {
  const { t } = useTranslation();

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800
                 border-2 border-dashed border-gray-300 dark:border-gray-600
                 rounded-lg p-6 gap-3
                 hover:border-primary hover:bg-primary/5 dark:hover:bg-primary/10
                 transition-colors
                 text-center"
    >
      <Plus size={20} className="text-gray-600" />


      <p className="font-medium text-gray-600">
        {t("dashboard.prescriptions.new")}
      </p>
    </button>
  );
}
