import { Ban, MessageSquare, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import { AppointmentApi } from "@/services/appointment";
import type { IPatient } from "@/types/_authenticated/patient";

interface AppointmentActionsProps {
  appointment: IPatient;
  showActions?: boolean;
  onActionComplete?: () => void;
}

const { useCancelAppointment, useLeaveFeedback } = new AppointmentApi();

export const AppointmentActions: React.FC<AppointmentActionsProps> = ({
  appointment,
  showActions = true,
  onActionComplete,
}) => {
  const { t } = useTranslation();
  const confirm = useConfirm();
  const queryClient = useQueryClient();

  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const { mutateAsync: cancelAppointment, isPending: isCanceling } =
    useCancelAppointment();
  const { mutateAsync: leaveFeedback, isPending: isSubmittingFeedback } =
    useLeaveFeedback();

  const canCancel =
    appointment.status === "PENDING" ||
    appointment.status === "WAITING" ||
    appointment.status === "APPROVED";

  const canLeaveFeedback =
    appointment.status === "COMPLETED" || appointment.status === "END_CALL";

  const handleCancelAppointment = async () => {
    const confirmed = await confirm({
      title: t(
        "dashboard.appointments.cancel_confirm_title",
        "Cancel Appointment"
      ),
      body: t(
        "dashboard.appointments.cancel_confirm_message",
        "Are you sure you want to cancel this appointment? This action cannot be undone."
      ),
      actionButton: t("common.confirm", "Confirm"),
      cancelButton: t("common.cancel", "Cancel"),
    });

    if (!confirmed) return;

    try {
      await cancelAppointment(appointment.appointmentId!);
      toast.success(
        t(
          "dashboard.appointments.cancel_success",
          "Appointment cancelled successfully"
        )
      );
      // Invalidate queries to refresh the data
      queryClient.invalidateQueries({
        queryKey: ["patient-appointments-infinite"],
      });
      queryClient.invalidateQueries({ queryKey: ["patient-appointment"] });
      onActionComplete?.();
    } catch (error) {
      toast.error(
        t(
          "dashboard.appointments.cancel_error",
          "Failed to cancel appointment. Please try again."
        )
      );
      console.error("Cancel appointment error:", error);
    }
  };

  const handleSubmitFeedback = async () => {
    if (rating === 0) {
      toast.error(
        t("dashboard.appointments.rating_required", "Please select a rating")
      );
      return;
    }

    try {
      await leaveFeedback({
        appointmentId: appointment.appointmentId!,
        rating,
        comment,
      });
      toast.success(
        t(
          "dashboard.appointments.feedback_success",
          "Feedback submitted successfully"
        )
      );
      setFeedbackDialogOpen(false);
      setRating(0);
      setComment("");
      // Invalidate queries to refresh the data
      queryClient.invalidateQueries({
        queryKey: ["patient-appointments-infinite"],
      });
      queryClient.invalidateQueries({ queryKey: ["patient-appointment"] });
      onActionComplete?.();
    } catch (error) {
      toast.error(
        t(
          "dashboard.appointments.feedback_error",
          "Failed to submit feedback. Please try again."
        )
      );
      console.error("Submit feedback error:", error);
    }
  };

  if (!showActions || (!canCancel && !canLeaveFeedback)) {
    return null;
  }

  return (
    <>
      <div className="flex gap-2 pt-3 border-t mt-3">
        {canCancel && (
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20"
            onClick={(e) => {
              e.stopPropagation();
              handleCancelAppointment();
            }}
            disabled={isCanceling}
          >
            <Ban className="w-4 h-4 mr-2" />
            {isCanceling
              ? t("common.canceling", "Canceling...")
              : t("dashboard.appointments.cancel", "Cancel")}
          </Button>
        )}
        {canLeaveFeedback && (
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-primary border-primary hover:bg-primary/10"
            onClick={(e) => {
              e.stopPropagation();
              setFeedbackDialogOpen(true);
            }}
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            {t("dashboard.appointments.leave_feedback", "Leave Feedback")}
          </Button>
        )}
      </div>

      {/* Feedback Dialog */}
      <Dialog open={feedbackDialogOpen} onOpenChange={setFeedbackDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {t("dashboard.appointments.leave_feedback", "Leave Feedback")}
            </DialogTitle>
            <DialogDescription>
              {t(
                "dashboard.appointments.feedback_description",
                "How was your experience with this appointment?"
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="rating">
                {t("dashboard.appointments.rating", "Rating")} *
              </Label>
              <div className="flex gap-2 justify-center py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment">
                {t("dashboard.appointments.comment", "Comment")} (
                {t("common.optional", "Optional")})
              </Label>
              <Textarea
                id="comment"
                placeholder={t(
                  "dashboard.appointments.comment_placeholder",
                  "Share your experience..."
                )}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={isSubmittingFeedback}>
                {t("common.cancel", "Cancel")}
              </Button>
            </DialogClose>
            <Button
              onClick={handleSubmitFeedback}
              disabled={isSubmittingFeedback || rating === 0}
            >
              {isSubmittingFeedback
                ? t("common.submitting", "Submitting...")
                : t("common.submit", "Submit")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
