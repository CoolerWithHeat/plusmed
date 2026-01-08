import { Loader2, XCircle } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { PaymentProvidersService } from "@/services/_authenticated/payments/payment-providers";

interface CancelPaymentDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	transactionId: string;
	onSuccess?: () => void;
}

export function CancelPaymentDialog({
	open,
	onOpenChange,
	transactionId,
	onSuccess,
}: CancelPaymentDialogProps) {
	const { t } = useTranslation();
	const paymentService = new PaymentProvidersService();
	const cancelMutation = paymentService.useCancelPayment();

	const handleCancel = async () => {
		try {
			await cancelMutation.mutateAsync({ transactionId });
			toast.success(
				t("payment.cancelSuccess") || "Payment cancelled successfully",
			);
			onSuccess?.();
			onOpenChange(false);
		} catch (error: unknown) {
			const errorMessage =
				error instanceof Error
					? error.message
					: t("payment.cancelFailed") || "Failed to cancel payment";
			toast.error(errorMessage);
		}
	};

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<div className="flex items-center gap-3">
						<XCircle className="w-6 h-6 text-red-500" />
						<AlertDialogTitle>
							{t("payment.cancelTitle") || "Cancel Payment"}
						</AlertDialogTitle>
					</div>
					<AlertDialogDescription>
						{t("payment.cancelDescription") ||
							"Are you sure you want to cancel this payment? This action cannot be undone."}
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel disabled={cancelMutation.isPending}>
						{t("common.no") || "No"}
					</AlertDialogCancel>
					<AlertDialogAction
						onClick={handleCancel}
						disabled={cancelMutation.isPending}
						className="bg-red-600 hover:bg-red-700"
					>
						{cancelMutation.isPending ? (
							<>
								<Loader2 className="mr-2 h-4 w-4 animate-spin" />
								{t("common.processing")}
							</>
						) : (
							t("common.yes") || "Yes, Cancel"
						)}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

interface CancelPaymentButtonProps {
	transactionId: string;
	onSuccess?: () => void;
	variant?:
		| "default"
		| "destructive"
		| "outline"
		| "secondary"
		| "ghost"
		| "link";
	size?: "default" | "sm" | "lg" | "icon";
	className?: string;
}

export function CancelPaymentButton({
	transactionId,
	onSuccess,
	variant = "destructive",
	size = "sm",
	className,
}: CancelPaymentButtonProps) {
	const { t } = useTranslation();
	const [isDialogOpen, setIsDialogOpen] = React.useState(false);

	return (
		<>
			<Button
				variant={variant}
				size={size}
				className={className}
				onClick={() => setIsDialogOpen(true)}
			>
				<XCircle className="mr-2 h-4 w-4" />
				{t("payment.cancel") || "Cancel"}
			</Button>

			<CancelPaymentDialog
				open={isDialogOpen}
				onOpenChange={setIsDialogOpen}
				transactionId={transactionId}
				onSuccess={onSuccess}
			/>
		</>
	);
}
