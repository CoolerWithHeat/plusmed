import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import CardIcon from "@/components/icons/card-icon";

interface AddCardDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export function AddCardDialog({ open, onOpenChange }: AddCardDialogProps) {
	const { t } = useTranslation();
	const [formData, setFormData] = useState({
		cardName: "",
		cardNumber: "",
		expiryDate: "",
		mfo: "",
		transitAccount: "",
		isInsurance: false,
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onOpenChange(false);
	};

	const handleInputChange = (field: string, value: string | boolean) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const formatCardNumber = (value: string) => {
		const cleaned = value.replace(/\s/g, "");
		const chunks = cleaned.match(/.{1,4}/g) || [];
		return chunks.join(" ");
	};

	const formatExpiryDate = (value: string) => {
		const cleaned = value.replace(/\D/g, "");
		if (cleaned.length >= 2) {
			return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
		}
		return cleaned;
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="!max-w-md max-h-[100vh] rounded-3xl">
				<DialogHeader>
					<DialogTitle className="sr-only">Add New Card</DialogTitle>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="space-y-6">
					{/* Card Preview */}
					<div className="relative">
						<div className="relative max-w-md mx-auto">
							<CardIcon className="w-full h-auto" />
							<div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
								<div className="flex justify-between items-start">
									<div className="text-white">
										<div className="font-bold text-lg">
											{formData.cardName || "Card Name"}
										</div>
									</div>
								</div>
								<div className="space-y-2">
									<div className="text-xl font-mono tracking-wider">
										{formData.cardNumber
											? formatCardNumber(formData.cardNumber).padEnd(19, "_")
											: "____  ____  ____  ____"}
									</div>
									<div className="flex justify-between items-end">
										<div className="text-sm">
											{formData.expiryDate || "__ /__"}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Insurance Checkbox */}
					<div className="flex items-center space-x-2">
						<Checkbox
							id="insurance"
							checked={formData.isInsurance}
							onCheckedChange={(checked) =>
								handleInputChange("isInsurance", checked as boolean)
							}
						/>
						<label
							htmlFor="insurance"
							className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
						>
							APEX sug'urta kartasi
						</label>
					</div>

					{/* Form Fields */}
					<div className="space-y-4">
						{/* Card Name */}
						<div className="space-y-2">
						<Label htmlFor="cardName">{t("creditCards.cardName")}</Label>
						<Input
							id="cardName"
							value={formData.cardName}
							onChange={(e) =>
								handleInputChange("cardName", e.target.value)
							}
							placeholder={t("creditCards.cardNamePlaceholder")}
						/>
						</div>

						{/* Card Number and Expiry Date */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
							<Label htmlFor="cardNumber">{t("creditCards.cardNumber")}</Label>
							<Input
								id="cardNumber"
								value={formData.cardNumber}
								onChange={(e) => {
									const value = e.target.value.replace(/\s/g, "");
									if (/^\d*$/.test(value) && value.length <= 16) {
										handleInputChange("cardNumber", value);
									}
								}}
								placeholder={t("creditCards.cardNumberPlaceholder")}
								maxLength={19}
							/>
							</div>

							<div className="space-y-2">
							<Label htmlFor="expiryDate">{t("creditCards.expiryDate")}</Label>
							<Input
								id="expiryDate"
								value={formData.expiryDate}
								onChange={(e) => {
									const formatted = formatExpiryDate(e.target.value);
									if (formatted.length <= 5) {
										handleInputChange("expiryDate", formatted);
									}
								}}
								placeholder={t("creditCards.expiryDatePlaceholder")}
									maxLength={5}
								/>
							</div>
						</div>

						{/* MFO */}
						<div className="space-y-2">
						<Label htmlFor="mfo">{t("creditCards.mfo")}</Label>
						<Input
							id="mfo"
							value={formData.mfo}
							onChange={(e) => handleInputChange("mfo", e.target.value)}
							placeholder={t("creditCards.mfoPlaceholder")}
						/>
						</div>

						{/* Transit Account */}
						<div className="space-y-2">
							<Label htmlFor="transitAccount">{t("creditCards.transitAccount")}</Label>
							<Input
								id="transitAccount"
								value={formData.transitAccount}
								onChange={(e) =>
									handleInputChange("transitAccount", e.target.value)
								}
								placeholder={t("creditCards.transitAccountPlaceholder")}
							/>
						</div>
					</div>

					{/* Submit Button */}
					<Button
						type="submit"
						className="w-full bg-primary hover:bg-primary text-white font-semibold py-5 text-md"
					>
						Saqlash
					</Button>
				</form>
			</DialogContent>    
		</Dialog>
	);
}
