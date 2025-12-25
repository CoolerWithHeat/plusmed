import { CheckCircle, XCircle, Loader2, AlertCircle } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PaymentProvidersService } from "@/services/_authenticated/payments/payment-providers";

type PaymentStatus = "success" | "failed" | "pending" | "cancelled";

export default function PaymentCallbackPage() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	
	const status = searchParams.get("status") as PaymentStatus | null;
	const transactionIdParam = searchParams.get("transactionId");

	const paymentService = new PaymentProvidersService();
	const { data: transactionData, isLoading, refetch } = paymentService.useGetTransactionStatus(
		transactionIdParam || undefined,
	);

	// Refetch on mount if we have a transaction ID
	useEffect(() => {
		if (transactionIdParam) {
			refetch();
		}
	}, [transactionIdParam, refetch]);

	const getStatusIcon = () => {
		const currentStatus = transactionData?.data?.status || status;
		switch (currentStatus) {
			case "success":
				return <CheckCircle className="w-20 h-20 text-green-500" />;
			case "failed":
				return <XCircle className="w-20 h-20 text-red-500" />;
			case "pending":
				return <Loader2 className="w-20 h-20 text-yellow-500 animate-spin" />;
			case "cancelled":
				return <AlertCircle className="w-20 h-20 text-gray-500" />;
			default:
				return <Loader2 className="w-20 h-20 text-gray-500 animate-spin" />;
		}
	};

	const getStatusTitle = () => {
		const currentStatus = transactionData?.data?.status || status;
		switch (currentStatus) {
			case "success":
				return t("payment.status.success") || "Payment Successful";
			case "failed":
				return t("payment.status.failed") || "Payment Failed";
			case "pending":
				return t("payment.status.pending") || "Payment Pending";
			case "cancelled":
				return t("payment.status.cancelled") || "Payment Cancelled";
			default:
				return t("payment.status.processing") || "Processing Payment...";
		}
	};

	const getStatusDescription = () => {
		const currentStatus = transactionData?.data?.status || status;
		switch (currentStatus) {
			case "success":
				return (
					t("payment.status.successDescription") ||
					"Your payment has been processed successfully. Your balance will be updated shortly."
				);
			case "failed":
				return (
					t("payment.status.failedDescription") ||
					"Your payment could not be processed. Please try again or contact support."
				);
			case "pending":
				return (
					t("payment.status.pendingDescription") ||
					"Your payment is being processed. This may take a few moments."
				);
			case "cancelled":
				return (
					t("payment.status.cancelledDescription") ||
					"Your payment was cancelled. No charges were made."
				);
			default:
				return (
					t("payment.status.processingDescription") ||
					"Please wait while we verify your payment..."
				);
		}
	};

	const handleGoToPaymentHistory = () => {
		navigate("/dashboard/payment-history");
	};

	const handleGoToDashboard = () => {
		navigate("/dashboard");
	};

	const handleTryAgain = () => {
		navigate("/dashboard/credit-cards");
	};

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-background">
				<Card className="w-full max-w-md">
					<CardContent className="pt-6 flex flex-col items-center space-y-4">
						<Loader2 className="w-16 h-16 text-primary animate-spin" />
						<h2 className="text-xl font-semibold">
							{t("payment.verifying") || "Verifying payment..."}
						</h2>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-background p-4">
			<Card className="w-full max-w-md">
				<CardContent className="pt-6">
					<div className="flex flex-col items-center space-y-6">
						{/* Status Icon */}
						<div className="flex items-center justify-center">
							{getStatusIcon()}
						</div>

						{/* Status Title */}
						<h2 className="text-2xl font-bold text-center">{getStatusTitle()}</h2>

						{/* Status Description */}
						<p className="text-center text-muted-foreground">
							{getStatusDescription()}
						</p>

						{/* Transaction Details */}
						{transactionData?.data && (
							<div className="w-full space-y-2 bg-muted p-4 rounded-lg">
								<div className="flex justify-between">
									<span className="text-sm text-muted-foreground">
										{t("payment.transactionId") || "Transaction ID"}:
									</span>
									<span className="text-sm font-medium">
										{transactionData.data.transactionId}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-sm text-muted-foreground">
										{t("payment.amount") || "Amount"}:
									</span>
									<span className="text-sm font-medium">
										{transactionData.data.amount.toLocaleString()} UZS
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-sm text-muted-foreground">
										{t("payment.provider") || "Provider"}:
									</span>
									<span className="text-sm font-medium">
										{transactionData.data.providerType}
									</span>
								</div>
							</div>
						)}

						{/* Action Buttons */}
						<div className="w-full space-y-2">
							<Button
								onClick={handleGoToPaymentHistory}
								className="w-full"
								variant="default"
							>
								{t("payment.viewHistory") || "View Payment History"}
							</Button>

							{(transactionData?.data?.status || status) === "failed" && (
								<Button
									onClick={handleTryAgain}
									className="w-full"
									variant="outline"
								>
									{t("payment.tryAgain") || "Try Again"}
								</Button>
							)}

							<Button
								onClick={handleGoToDashboard}
								className="w-full"
								variant="ghost"
							>
								{t("payment.backToDashboard") || "Back to Dashboard"}
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
