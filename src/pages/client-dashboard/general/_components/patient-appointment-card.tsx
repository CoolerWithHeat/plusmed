import { Button, Card } from "@/components";
import type { IPatient } from "@/types/_authenticated/patient";
import { MessageCircleMore } from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { cn } from "../../../../lib/utils";
import {
  AppointmentStatus,
  appointmentStatusMap,
} from "../../make-appointment/_enums/appointment-status";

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
  return (
    <Card
      onClick={onClick}
      className={cn(
        "border border-gray-200 rounded-2xl p-4 flex flex-col h-full transition-all cursor-pointer bg-white",
        className
      )}
    >
      <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
        <div className="flex-shrink-0">
          <img
            className="w-24 h-24 rounded-lg object-cover"
            src={
              appointment.doctorImage ||
              "/placeholder.svg?height=64&width=64&query=doctor"
            }
            alt={appointment.doctorName || "Doctor"}
          />
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <h3 className="text-xl font-semibold text-gray-900 truncate">
            {appointment.doctorName || "Doctor Name"}
          </h3>
          <p className="text-sm text-gray-600">
            {appointment.timeSlot || "Time not specified"}
          </p>
          <p
            className={cn("text-sm font-medium mt-1", {
              "text-red-600":
                appointment.status === AppointmentStatus.CANCELLED &&
                appointment.status === AppointmentStatus.CANCELLED,
              "text-green-600":
                appointment.status === AppointmentStatus.COMPLETED,
              "text-yellow-600":
                appointment.status === AppointmentStatus.PENDING,
            })}
          >
            {t(appointmentStatusMap[appointment.status as AppointmentStatus])}
          </p>
        </div>

        {/* Action Button */}
        <div className="flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onChat?.();
            }}
            type="button"
            className="w-14 h-14 rounded-full bg-[rgba(233,13,51,0.1)] flex items-center justify-center hover:bg-[rgba(233,13,51,0.2)] transition-colors"
            aria-label="Chat with doctor"
          >
            <MessageCircleMore className="w-5 h-5 text-destructive" />
          </button>
        </div>
      </div>
      {(appointment.status === AppointmentStatus.PENDING ||
        appointment.status === AppointmentStatus.APPROVED ||
        appointment.status === AppointmentStatus.UPCOMING ||
        appointment.status === AppointmentStatus.WAITING) && (
        <div className="flex gap-3 mt-4">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onCancel();
            }}
            variant="outline"
            className="flex-1 border-red-600 capitalize text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl h-11"
          >
            {t("dashboard.make-appointment.cancel-appointment")}
          </Button>

          <Button
            onClick={(e) => {
              e.stopPropagation();
              onReschedule();
            }}
            className="flex-1 bg-red-600 capitalize text-sm hover:bg-red-700 text-white rounded-xl h-11"
          >
            {t("dashboard.make-appointment.reschedule")}
          </Button>
        </div>
      )}
    </Card>
  );
};

export default PatientAppointmentCard;
