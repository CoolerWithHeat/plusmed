import { formatDistance } from "date-fns";
import { Phone, Star } from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { formatPhoneNumberIntl } from "react-phone-number-input";
import { Card } from "@/components";
import { useLocale } from "@/hooks/use-locale";
import type { IAppointment } from "@/types/_authenticated/appointment";
import { DoctorAppointmentActions } from "@/pages/client-dashboard/general/_components/doctor-appointment-actions";

interface AppointmentCardProps {
  appointment: IAppointment;
  onMessageClick?: (appointmentId?: number) => void;
  onCallClick?: (appointmentId?: number) => void;
  onClick?: () => void;
  className?: string;
  showActions?: boolean;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  className = "",
  onClick = () => {},
  showActions = true,
}) => {
  const { t } = useTranslation();
  const { currentLocale } = useLocale();
  console.log(appointment);

  return (
    <Card
      className={`border border-gray-200 dark:border-gray-600 rounded-xl p-4 space-y-4 transition-all hover:shadow-md ${className} ${
        appointment.isCanceled ? "opacity-80" : ""
      }`}
      onClick={() => onClick()}
    >
      {/* Header - Patient Info */}
      <div className="flex items-center gap-3 pb-3 border-b">
        <div className="relative">
          <img
            className="w-12 h-12 rounded-full object-cover border"
            src={appointment.patientImage || "/api/placeholder/48/48"}
            alt={appointment.patientName || "Patient"}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            title={appointment.patientName || ""}
            className="font-medium text-gray-900 dark:text-white cursor-pointer truncate"
          >
            {appointment.patientName || t("dashboard.make-appointment.unknown")}
          </h3>
          {appointment.mobileNumber && (
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Phone className="w-3 h-3" />
              <span>{formatPhoneNumberIntl(appointment.mobileNumber)}</span>
            </div>
          )}
        </div>
        {appointment.rating != null && (
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-medium">{appointment.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Main Content - Doctor & Appointment Info */}
      <div className="flex gap-4">
        <div className="flex-1 min-w-0 space-y-3">
          {/* Doctor Name */}
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900 truncate dark:text-gray-300">
              {appointment.doctorName ||
                t("dashboard.make-appointment.unknownDoctor")}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-gray-600 pl-5 dark:text-gray-400">
                {appointment.date &&
                !Number.isNaN(new Date(appointment.date).getTime())
                  ? formatDistance(new Date(appointment.date), new Date(), {
                      addSuffix: true,
                      locale: currentLocale,
                    })
                  : "-"}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-gray-600 pl-5 dark:text-gray-400">
                {appointment.timeSlot || "-"}
              </div>
            </div>
          </div>

          {/* Cancellation Info */}
          {appointment.isCanceled && appointment.cancelledBy && (
            <div className="pt-2 border-t">
              {appointment.cancelledReason && (
                <div className="text-xs text-gray-500 mt-1">
                  <span>{t("dashboard.make-appointment.reason")}</span>:{" "}
                  {appointment.cancelledReason}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Doctor Action Buttons */}
        <DoctorAppointmentActions
          appointment={appointment}
          showActions={showActions}
        />
      </div>
    </Card>
  );
};
