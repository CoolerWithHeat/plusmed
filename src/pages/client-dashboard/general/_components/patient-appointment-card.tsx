import { Star } from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components";
import type { IPatient } from "@/types/_authenticated/patient";

interface PatientAppointmentCardProps {
  appointment: IPatient;
  onClick?: () => void;
  className?: string;
}

export const PatientAppointmentCard: React.FC<PatientAppointmentCardProps> = ({
  appointment,
  className = "",
  onClick = () => {},
}) => {
  const { t } = useTranslation();

  return (
    <Card
      className={`border border-gray-200 dark:border-gray-600 rounded-xl p-4 space-y-3 transition-all cursor-pointer ${className} ${
        appointment.status === "CANCELED" ? "opacity-80" : ""
      }`}
      onClick={() => onClick()}
    >
      {/* Header - Doctor Info */}
      <div className="flex items-center gap-3 pb-3 border-b">
        <div className="relative">
          <img
            className="w-12 h-12 rounded-full object-cover border"
            src={appointment.doctorImage || "/api/placeholder/48/48"}
            alt={appointment.doctorName || "Doctor"}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            title={appointment.doctorName || ""}
            className="font-medium text-gray-900 dark:text-white truncate"
          >
            {appointment.doctorName ||
              t("dashboard.make-appointment.unknownDoctor")}
          </h3>
          {appointment.speciality && appointment.speciality.length > 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {appointment.speciality.join(", ")}
            </p>
          )}
        </div>
        {appointment.rating != null && (
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-medium">{appointment.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="space-y-2">
        {/* Time Slot */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t("dashboard.make-appointment.timeSlot", "Time Slot")}:
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {appointment.timeSlot || "-"}
          </span>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t("dashboard.make-appointment.status", "Status")}:
          </span>
          <span
            className={`text-sm px-2 py-1 rounded ${
              appointment.status === "CANCELED"
                ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
            }`}
          >
            {appointment.status}
          </span>
        </div>

        {/* Cancellation Info */}
        {appointment.status === "CANCELED" && (
          <div className="pt-2 border-t space-y-2">
            {appointment.cancelledBy && (
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("dashboard.make-appointment.cancelledBy", "Cancelled By")}:
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400 text-right flex-1 ml-2">
                  {appointment.cancelledBy}
                </span>
              </div>
            )}
            {appointment.cancelledReason && (
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("dashboard.make-appointment.reason", "Reason")}:
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400 text-right flex-1 ml-2">
                  {appointment.cancelledReason}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};
