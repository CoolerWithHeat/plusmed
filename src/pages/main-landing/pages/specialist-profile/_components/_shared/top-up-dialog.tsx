import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type PaymentMethod = "payme" | "click" | "uzum" | "visa" | "coupon" | "cash";

interface PaymentMethodOption {
	id: PaymentMethod;
	icon?: string;
	label?: string;
	isIcon?: boolean;
}

const PAYMENT_METHODS: PaymentMethodOption[] = [
	{ id: "payme", icon: "/icons/payment-icon/payme.svg" },
	{ id: "click", icon: "/icons/payment-icon/click.svg" },
	{ id: "uzum", icon: "/icons/payment-icon/uzum.svg" },
	{ id: "visa", isIcon: true },
	{ id: "coupon", label: "Coupon", isIcon: true },
	{ id: "cash", label: "Cash", isIcon: true },
];

const QUICK_AMOUNTS = [50000, 70000, 100000, 130000, 150000, 170000, 200000];

interface TopUpDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit?: (amount: number, method: PaymentMethod) => void;
	className?: string;
}

/**
 * Reusable top-up dialog component with payment methods and amount selection
 */
export function TopUpDialog({
	open,
	onOpenChange,
	onSubmit,
	className,
}: TopUpDialogProps) {
	const { t } = useTranslation();
	const [amount, setAmount] = useState("");
	const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);

	const handleSubmit = () => {
		if (amount && selectedMethod) {
			onSubmit?.(Number(amount), selectedMethod);
		}
		onOpenChange(false);
		setAmount("");
		setSelectedMethod(null);
	};

	const handleClose = () => {
		onOpenChange(false);
		setAmount("");
		setSelectedMethod(null);
	};

	return (
		<Dialog open={open} onOpenChange={handleClose}>
			<DialogContent className={cn("sm:max-w-md", className)}>
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-lg font-bold font-montserrat">
						{t("landing-parts.doctor-profile.top-up-card")}
					</h3>
				</div>

				{/* Payment Methods */}
				<div className="mb-4">
					<p className="text-sm font-semibold mb-3">
						{t("landing-parts.doctor-profile.select-payment-method")}
					</p>
					<div className="grid grid-cols-4 gap-3">
						{PAYMENT_METHODS.map((method) => (
							<PaymentMethodButton
								key={method.id}
								method={method}
								isSelected={selectedMethod === method.id}
								onClick={() => setSelectedMethod(method.id)}
							/>
						))}
					</div>
				</div>

				{/* Amount Input */}
				<div className="mb-4">
					<label className="text-sm font-semibold mb-2 block">
						{t("landing-parts.doctor-profile.enter-amount")}
					</label>
					<Input
						type="text"
						value={amount}
						onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
						placeholder="0 UZS"
						className="w-full h-12"
					/>

					{/* Quick Amount Buttons */}
					<div className="grid grid-cols-4 gap-2 mt-3">
						{QUICK_AMOUNTS.map((quickAmount) => (
							<Button
								key={quickAmount}
								type="button"
								variant="ghost"
								onClick={() => setAmount(quickAmount.toString())}
								className={cn(
									"py-2 text-sm h-auto",
									amount === quickAmount.toString()
										? "text-primary font-semibold"
										: "text-gray-600 hover:text-primary"
								)}
							>
								{quickAmount.toLocaleString()}
							</Button>
						))}
					</div>
				</div>

				{/* Submit Button */}
				<Button
					type="button"
					onClick={handleSubmit}
					disabled={!amount || !selectedMethod}
					className={cn(
						"w-full rounded-lg h-12 font-semibold",
						amount && selectedMethod
							? "!bg-primary hover:!bg-primary/90 text-white"
							: "!bg-gray-400 text-white cursor-not-allowed"
					)}
				>
					{t("landing-parts.doctor-profile.top-up")}
				</Button>
			</DialogContent>
		</Dialog>
	);
}

interface PaymentMethodButtonProps {
	method: PaymentMethodOption;
	isSelected: boolean;
	onClick: () => void;
}

function PaymentMethodButton({ method, isSelected, onClick }: PaymentMethodButtonProps) {
	return (
		<Button
			variant="outline"
			onClick={onClick}
			className={cn(
				"p-3 h-auto flex items-center justify-center",
				isSelected
					? "border-primary bg-primary/5 ring-2 ring-primary"
					: "bg-gray-50 hover:bg-gray-100"
			)}
		>
			{method.id === "visa" ? (
				<div className="flex gap-1 items-center justify-center">
					<img src="/icons/payment-icon/visa.svg" alt="Visa" className="w-1/2" />
					<img src="/icons/payment-icon/master-card.svg" alt="Mastercard" className="w-1/2" />
				</div>
			) : method.isIcon ? (
				<div className="text-center">
					<div className="text-2xl">{method.id === "coupon" ? "%" : "$"}</div>
					<div className="text-xs">{method.label}</div>
				</div>
			) : (
				<img src={method.icon} alt={method.id} className="w-full" />
			)}
		</Button>
	);
}
