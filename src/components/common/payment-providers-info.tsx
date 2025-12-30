import { CheckCircle, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PaymentProvidersService } from "@/services/_authenticated/payments/payment-providers";

export function PaymentProvidersInfo() {
	const { t } = useTranslation();
	const paymentService = new PaymentProvidersService();
	const { data, isLoading } = paymentService.useGetProviderDetails();

	if (isLoading) {
		return (
			<Card>
				<CardHeader>
					<CardTitle>
						{t("payment.providers.title") || "Payment Providers"}
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="space-y-3">
						{[1, 2, 3, 4].map((i) => (
							<Skeleton key={i} className="h-16 w-full" />
						))}
					</div>
				</CardContent>
			</Card>
		);
	}

	const providers = data?.data?.providers || [];

	if (providers.length === 0) {
		return null;
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle>{t("payment.providers.title") || "Payment Providers"}</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="space-y-3">
					{providers.map((provider) => (
						<div
							key={provider.name}
							className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
						>
							<div className="flex items-center gap-3">
								{provider.logo && (
									<img
										src={provider.logo}
										alt={provider.name}
										className="w-10 h-10 object-contain"
									/>
								)}
								<div>
									<p className="font-medium">{provider.name}</p>
									<p className="text-xs text-muted-foreground">
										{t("payment.providers.limits") || "Limits"}:{" "}
										{provider.minAmount.toLocaleString()} -{" "}
										{provider.maxAmount.toLocaleString()} UZS
									</p>
								</div>
							</div>
							<div className="flex items-center gap-2">
								{provider.isActive ? (
									<CheckCircle className="w-5 h-5 text-green-500" />
								) : (
									<XCircle className="w-5 h-5 text-red-500" />
								)}
								<span
									className={`text-xs font-medium ${
										provider.isActive ? "text-green-600" : "text-red-600"
									}`}
								>
									{provider.isActive
										? t("payment.providers.active") || "Active"
										: t("payment.providers.inactive") || "Inactive"}
								</span>
							</div>
						</div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
