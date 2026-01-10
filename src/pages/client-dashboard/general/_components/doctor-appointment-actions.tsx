import { Check, X } from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import { AppointmentsService } from "@/services/_authenticated/appointments";
import type { IAppointment } from "@/types/_authenticated/appointment";

interface DoctorAppointmentActionsProps {
  appointment: IAppointment;
  showActions?: boolean;
  onActionComplete?: () => void;
}

const appointmentsService = new AppointmentsService();
const { useApproveAppointment, useRejectAppointment } = appointmentsService;

export const DoctorAppointmentActions: React.FC<
  DoctorAppointmentActionsProps
> = ({ appointment, showActions = true, onActionComplete }) => {
  const { t } = useTranslation();
  const confirm = useConfirm();
  const queryClient = useQueryClient();

  const { mutateAsync: approveAppointment, isPending: isApproving } =
    useApproveAppointment();
  const { mutateAsync: rejectAppointment, isPending: isRejecting } =
    useRejectAppointment();

  const canApprove = appointment.status === "PENDING";
  const canReject = appointment.status === "PENDING";

  const handleApproveAppointment = async () => {
    const confirmed = await confirm({
      title: t(
        "dashboard.appointments.approve_confirm_title",
        "Approve Appointment"
      ),
      body: t(
        "dashboard.appointments.approve_confirm_message",
        "Are you sure you want to approve this appointment?"
      ),
      actionButton: t("common.approve", "Approve"),
      cancelButton: t("common.cancel", "Cancel"),
    });

    if (!confirmed) return;

    try {
      await approveAppointment(appointment.appointmentId!);
      toast.success(
        t(
          "dashboard.appointments.approve_success",
          "Appointment approved successfully"
        )
      );
      // Invalidate queries to refresh the data
      queryClient.invalidateQueries({
        queryKey: ["appointments-infinite"],
      });
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onActionComplete?.();
    } catch (error) {
      toast.error(
        t(
          "dashboard.appointments.approve_error",
          "Failed to approve appointment. Please try again."
        )
      );
      console.error("Approve appointment error:", error);
    }
  };

  const handleRejectAppointment = async () => {
    const confirmed = await confirm({
      title: t(
        "dashboard.appointments.reject_confirm_title",
        "Reject Appointment"
      ),
      body: t(
        "dashboard.appointments.reject_confirm_message",
        "Are you sure you want to reject this appointment? This action cannot be undone."
      ),
      actionButton: t("common.reject", "Reject"),
      cancelButton: t("common.cancel", "Cancel"),
    });

    if (!confirmed) return;

    try {
      await rejectAppointment(appointment.appointmentId!);
      toast.success(
        t(
          "dashboard.appointments.reject_success",
          "Appointment rejected successfully"
        )
      );
      // Invalidate queries to refresh the data
      queryClient.invalidateQueries({
        queryKey: ["appointments-infinite"],
      });
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onActionComplete?.();
    } catch (error) {
      toast.error(
        t(
          "dashboard.appointments.reject_error",
          "Failed to reject appointment. Please try again."
        )
      );
      console.error("Reject appointment error:", error);
    }
  };

  if (!showActions || (!canApprove && !canReject)) {
    return null;
  }

  return (
    <div className="flex gap-2 pt-3 border-t mt-3">
      {canApprove && (
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-green-600 border-green-200 hover:bg-green-50 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900/20"
          onClick={(e) => {
            e.stopPropagation();
            handleApproveAppointment();
          }}
          disabled={isApproving}
        >
          <Check className="w-4 h-4 mr-2" />
          {isApproving
            ? t("common.approving", "Approving...")
            : t("dashboard.appointments.approve", "Approve")}
        </Button>
      )}
      {canReject && (
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20"
          onClick={(e) => {
            e.stopPropagation();
            handleRejectAppointment();
          }}
          disabled={isRejecting}
        >
          <X className="w-4 h-4 mr-2" />
          {isRejecting
            ? t("common.rejecting", "Rejecting...")
            : t("dashboard.appointments.reject", "Reject")}
        </Button>
      )}
    </div>
  );
};
