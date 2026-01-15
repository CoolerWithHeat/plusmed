import {
  AlertCircle,
  Calendar,
  Clock,
  FileText,
  MinusIcon,
  Star,
  User,
  X,
} from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { format, isValid } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { IPatient } from "@/types/_authenticated/patient";
import { useLocale } from "@/hooks/use-locale";

interface AppointmentDetailsModalProps {
  appointment: IPatient | null;
  open: boolean;
  onClose: () => void;
}

export const AppointmentDetailsModal: React.FC<
  AppointmentDetailsModalProps
> = ({ appointment, open, onClose }) => {
  const { t } = useTranslation();
  const { currentLocale } = useLocale();

  if (!appointment) return null;

  const formatDateLocal = (dateInput: string | Date): string => {
    if (!dateInput) return "";
    const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
    return format(date, "dd.MM.yyyy", { locale: currentLocale });
  };

  const formatDateLocalWithTime24 = (dateInput: string | Date): string => {
    if (!dateInput) return "";
    const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
    return format(date, "dd.MM.yyyy HH:mm", { locale: currentLocale });
  };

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

  const getAppointmentTypeLabel = (type: string) => {
    return t(`dashboard.make-appointment.types.${type}`, type);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        showCloseButton={false}
        className="max-w-xl max-h-[90vh] overflow-y-auto p-0 gap-0"
      >
        <div className="flex justify-end px-4 pt-3 pb-0">
          <DialogClose className="rounded-full p-2 mr-2 mb-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </DialogClose>
        </div>
        <div className="space-y-6 px-6 pb-6">
          {/* Doctor Information */}
          <div className="flex items-start gap-4">
            <img
              className="w-20 h-20 rounded-full object-cover border-2"
              src={appointment.doctorImage || "/api/placeholder/80/80"}
              alt={appointment.doctorName || "Doctor"}
            />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  {appointment.doctorName ||
                    t("dashboard.make-appointment.unknownDoctor")}
                </h3>
                {appointment.rating != null && (
                  <Badge className="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 px-2.5 py-1 flex justify-center items-center gap-1.5 border-0">
                    <Star className="w-4 h-4 fill-red-600 text-red-600 dark:fill-red-400 dark:text-red-400" />
                    <span className="text-base font-semibold">
                      {appointment.rating.toFixed(1)}
                    </span>
                  </Badge>
                )}
              </div>
              {appointment.speciality && appointment.speciality.length > 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {appointment.speciality.join(", ")}
                </p>
              )}
              {/* Doctor Education */}
              {appointment.doctorEducationLevels &&
                appointment.doctorEducationLevels.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {appointment.doctorEducationLevels.map((edu, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="text-xs bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
                      >
                        {edu.label}
                      </Badge>
                    ))}
                  </div>
                )}
            </div>
          </div>

          <Separator />

          {/* Appointment Information */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Appointment ID */}
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t(
                      "dashboard.make-appointment.appointmentId",
                      "Appointment ID"
                    )}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {appointment.appointmentId}
                  </p>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("dashboard.make-appointment.date", "Date")}
                  </p>
                  {isValid(appointment.date) ? (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDateLocal(appointment.date)}
                    </p>
                  ) : (
                    <MinusIcon />
                  )}
                </div>
              </div>

              {/* Time Slot */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("dashboard.make-appointment.timeSlot", "Time Slot")}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {appointment.timeSlot || "-"}
                  </p>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("dashboard.make-appointment.status", "Status")}
                  </p>
                  <Badge
                    className={`mt-1 ${getStatusColor(appointment.status)}`}
                  >
                    {t(
                      `dashboard.make-appointment.statuses.${appointment.status}`,
                      appointment.status
                    )}
                  </Badge>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t(
                      "dashboard.make-appointment.appointmentType",
                      "Appointment Type"
                    )}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {getAppointmentTypeLabel(appointment.appointmentType)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t(
                      "dashboard.make-appointment.patientName",
                      "Patient Name"
                    )}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {appointment.patientName}
                  </p>
                </div>
              </div>

              {appointment.createdDate && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t(
                        "dashboard.make-appointment.createdDate",
                        "Created Date"
                      )}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDateLocalWithTime24(appointment.createdDate)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Reason */}
          {(appointment.reason || appointment.cancelledReason) && (
            <>
              <Separator />
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("dashboard.make-appointment.reason", "Reason")}:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                  {appointment.reason || appointment.cancelledReason}
                </p>
              </div>
            </>
          )}

          {/* Cancelled By */}
          {appointment.cancelledBy && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("dashboard.make-appointment.cancelledBy", "Cancelled By")}:
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                {appointment.cancelledBy}
              </p>
            </div>
          )}

          {/* Call Information */}
          {appointment.hasCalls && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("dashboard.make-appointment.callCount", "Call Count")}:
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {appointment.callCount}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
