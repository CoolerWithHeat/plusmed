// create-prescription-step-one.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { Button } from "@/components";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Textarea } from "@/components/ui/textarea";
import { formatDateLocal } from "@/utils/date-format";

// Define types
type BaseData = {
	consultationDate: Date;
	diagnosis: string;
};

type Appointment = {
	appointmentId: number;
	date: Date;
	doctorName: string;
	complaint?: string;
	reason?: string;
};

interface Props {
	initialData?: BaseData;
	appointmentData?: Appointment | null;
	onCancel: () => void;
	onBack?: () => void;
	onContinue: (data: BaseData) => void;
}

export default function CreatePrescriptionStepOne({
	initialData,
	appointmentData,
	onContinue,
	onCancel,
	onBack,
}: Props) {
	const { t } = useTranslation();

	const prescriptionStepOneSchema = useMemo(
		() =>
			z.object({
				consultationDate: z.date({
					message: t("dashboard.prescriptions.errors.consultation-date-required"),
				}),
				diagnosis: z
					.string()
					.min(1, t("dashboard.prescriptions.errors.diagnosis-required")),
			}),
		[t],
	);

	type Inputs = z.infer<typeof prescriptionStepOneSchema>;

	const {
		control,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<Inputs>({
		resolver: zodResolver(prescriptionStepOneSchema),
		defaultValues: initialData ?? {
			consultationDate: appointmentData?.date || new Date(),
			diagnosis: appointmentData?.complaint || "",
		},
	});

	// Reset form when initialData or appointmentData changes
	useEffect(() => {
		const defaultValues = {
			consultationDate: appointmentData?.date || new Date(),
			diagnosis: appointmentData?.complaint || "",
		};

		if (initialData) {
			reset(initialData);
		} else {
			reset(defaultValues);
		}
	}, [initialData, appointmentData, reset]);

	return (
		<form onSubmit={handleSubmit(onContinue)} className="space-y-5 py-6">
			{/* Show appointment info if available */}
			{appointmentData && (
				<div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mb-4">
					<h3 className="font-medium mb-2">
						{t("dashboard.prescriptions.selected-appointment")}
					</h3>
					<div className="text-sm text-muted-foreground space-y-1">
						<div>
							{`${t("dashboard.prescriptions.date")}: `}{" "}
							{formatDateLocal(appointmentData.date)}
						</div>
						<div>
							{`${t("dashboard.prescriptions.doctor")}: `}{" "}
							{appointmentData.doctorName || "-"}
						</div>
						{appointmentData.complaint && (
							<div>
								{`${t("dashboard.prescriptions.complaint")}:`}{" "}
								{appointmentData.complaint}
							</div>
						)}
					</div>
				</div>
			)}

			{/* Consultation Date */}
			<div className="space-y-2">
				<label className="text-sm font-medium">
					{t("dashboard.prescriptions.consultation-date")}
				</label>

				<Controller
					control={control}
					name="consultationDate"
					render={({ field }) => (
						<DatePicker
							className="w-full rounded-xl border-gray-200 dark:border-gray-600"
							selected={field.value}
							variant="secondary"
							onSelect={(date) => field.onChange(date || undefined)}
							placeholderText={t("dashboard.prescriptions.select-date")}
						/>
					)}
				/>
				{errors.consultationDate && (
					<p className="text-sm text-red-500">{errors.consultationDate.message}</p>
				)}
			</div>

			{/* Diagnosis */}
			<div className="space-y-2">
				<label className="text-sm font-medium">
					{t("dashboard.prescriptions.diagnosis")}
				</label>

				<Controller
					control={control}
					name="diagnosis"
					render={({ field }) => (
						<Textarea
							className="w-full min-h-[100px]"
							value={field.value}
							resize="none"
							onChange={field.onChange}
							placeholder={t("dashboard.prescriptions.diagnosis-placeholder")}
						/>
					)}
				/>
				{errors.diagnosis && (
					<p className="text-sm text-red-500">{errors.diagnosis.message}</p>
				)}
			</div>

			<div className="flex gap-2">
				{onBack && (
					<Button
						type="button"
						variant="outline"
						className="flex-1 py-6"
						onClick={onBack}
					>
						{t("common.back")}
					</Button>
				)}
				<Button
					type="submit"
					className="flex-1 bg-red-600 hover:bg-red-700 rounded-xl py-6"
				>
					{t("common.continue")}
				</Button>
			</div>

			<button
				type="button"
				onClick={onCancel}
				className="w-full text-center text-sm text-muted-foreground"
			>
				{t("common.cancel")}
			</button>
		</form>
	);
}
