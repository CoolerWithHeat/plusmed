import { Button, Card } from "@/components";
import type { IPatient } from "@/types/_authenticated/patient";
import { MessageCircleMore } from "lucide-react";
import type React from "react";
import { cn } from "../../../../lib/utils";
import {
  AppointmentStatus,
  appointmentStatusMap,
} from "../../make-appointment/_enums/appointment-status";
import { useTranslation } from "react-i18next";

interface PatientAppointmentCardProps {
  appointment: IPatient;
  className?: string;
  onReschedule: () => void;
  onCancel: () => void;
  onClick?: () => void;
}

export const PatientAppointmentCard: React.FC<PatientAppointmentCardProps> = ({
  appointment,
  className = "",
  onCancel,
  onReschedule,
  onClick,
}) => {
  const { t } = useTranslation();
  return (
    <Card
      onClick={onClick}
      className={cn(
        "border border-gray-200 rounded-2xl p-6 flex flex-col h-full transition-all cursor-pointer bg-white",
        className,
      )}
    >
      <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
        <div className="flex-shrink-0">
          <img
            className="w-16 h-16 rounded-lg object-cover"
            src={
              appointment.doctorImage ||
              "/placeholder.svg?height=64&width=64&query=doctor"
            }
            alt={appointment.doctorName || "Doctor"}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {appointment.doctorName || "Doctor Name"}
          </h3>
          <p className="text-sm text-gray-600">
            {appointment.timeSlot || "Time not specified"}
          </p>
          <p className="text-sm font-medium text-red-600 mt-1">
            {t(appointmentStatusMap[appointment.status as AppointmentStatus])}
          </p>
        </div>

        {/* Action Button */}
        <div className="flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            type="button"
            className="w-12 h-12 rounded-full bg-[rgba(233,13,51,0.1)] flex items-center justify-center hover:bg-[rgba(233,13,51,0.2)] transition-colors"
            aria-label="More options"
          >
            <MessageCircleMore className="w-5 h-5 text-destructive" />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4">
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onCancel();
          }}
          variant="outline"
          className="flex-1 border-red-600 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl h-11"
        >
          Cancel Appointment
        </Button>

        <Button
          onClick={(e) => {
            e.stopPropagation();
            onReschedule();
          }}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl h-11"
        >
          {t("dashboard.make-appointment.reschedule")}
        </Button>
      </div>
    </Card>
  );
};

export default PatientAppointmentCard;
