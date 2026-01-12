import { Button, Card } from "@/components";
import type { IPatient } from "@/types/_authenticated/patient";
import type React from "react";
import { useTranslation } from "react-i18next";
import { cn } from "../../../../lib/utils";
import { AppointmentStatus } from "../../make-appointment/_enums/appointment-status";
import { MessageCircleMore, Star } from "lucide-react";

interface PatientAppointmentCardProps {
  appointment: IPatient;
  className?: string;
  onReschedule: () => void;
  onCancel: () => void;
  onClick?: () => void;
  onChat?: () => void;
}

export const PatientAppointmentCard: React.FC<PatientAppointmentCardProps> = ({
  appointment,
  className = "",
  onCancel,
  onReschedule,
  onClick,
  onChat,
}) => {
  const { t } = useTranslation();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CANCELED":
      case "CANCELLED":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
      case "MISSED":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300";
      case "EXPIRED":
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
      case "REJECTED":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
      case "COMPLETED":
      case "END_CALL":
        return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
      case "PENDING":
      case "WAITING":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  return (
    <Card
      onClick={onClick}
      className={cn(
        "border border-gray-200 dark:border-gray-600 rounded-xl p-4 flex flex-col h-full transition-all cursor-pointer",
        className,
        appointment.status === AppointmentStatus.CANCELED && "opacity-80"
      )}
    >
      {/* Header - Doctor Info */}
      <div className="flex items-center gap-3 pb-3 border-b">
        <div className="relative">
          <img
            className="w-12 h-12 rounded-full object-cover border"
            src={appointment.doctorImage || "/api/placeholder/48/48"}
            alt={appointment.doctorName?.slice(0, 1) || "D"}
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
        <div className="flex items-center gap-2">
          {appointment.rating != null && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-primary fill-current" />
              <span className="font-medium">
                {appointment.rating.toFixed(1)}
              </span>
            </div>
          )}
          {/* Chat Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onChat?.();
            }}
            type="button"
            className="w-8 h-8 rounded-full bg-[rgba(233,13,51,0.1)] flex items-center justify-center hover:bg-[rgba(233,13,51,0.2)] transition-colors"
            aria-label="Chat with doctor"
          >
            <MessageCircleMore className="w-4 h-4 text-destructive" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-2">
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
            className={`text-sm px-2 py-1 rounded ${getStatusColor(
              appointment.status
            )}`}
          >
            {t(`dashboard.make-appointment.statuses.${appointment.status}`)}
          </span>
        </div>

        {/* Reason - Show for all appointments if available */}
        {(appointment.reason || appointment.cancelledReason) && (
          <div className="pt-2 border-t">
            <div className="flex items-start gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                {t("dashboard.make-appointment.reason", "Reason")}:
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400 flex-1 break-words">
                {appointment.reason || appointment.cancelledReason}
              </span>
            </div>
          </div>
        )}

        {/* Cancellation Info */}
        {appointment.status === AppointmentStatus.CANCELED &&
          appointment.cancelledBy && (
            <div className="pt-2 border-t">
              <div className="flex items-start gap-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  {t("dashboard.make-appointment.cancelledBy", "Cancelled By")}:
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400 flex-1 break-words">
                  {appointment.cancelledBy}
                </span>
              </div>
            </div>
          )}

        {appointment?.status === AppointmentStatus?.PENDING && (
          <div className="flex items-center justify-between">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onCancel();
              }}
              variant="outline"
              className="border-destructive text-destructive hover:text-red-500 hover:border-red-500 hover:opacity-95"
            >
              {t(
                "dashboard.make-appointment.cancel-appointment",
                "Cancel Appointment"
              )}
            </Button>

            <Button
              onClick={(e) => {
                e.stopPropagation();
                onReschedule();
              }}
            >
              {t("dashboard.make-appointment.reschedule", "Reschedule")}
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PatientAppointmentCard;
