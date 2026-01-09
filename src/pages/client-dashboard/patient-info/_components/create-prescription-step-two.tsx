// src/pages/client-dashboard/patient-info/_components/create-prescription-step-two.tsx

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useEffect, useRef, useState } from "react";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { GroupTimePicker } from "@/components/ui/time-picker/time-picker";
import { cn } from "@/lib/utils";
import { PrescriptionsApi } from "@/services/prescriptions";
import type {
	CreatePrescriptionRequest,
	DrugPrescription,
	DrugTakeTime,
	EditPrescriptionRequest,
} from "@/types/_authenticated/prescriptions";
import { formatDateLocal } from "@/utils/date-format";
import {
	DurationTypeEnum,
	PeriodicityEnum,
	type PrescriptionFormData,
	prescriptionSchema,
} from "../prescription-schema";
import { DrugSearchInput } from "./drug-search-input";
import type { BaseData } from "./create-prescription-dialog";

export default function CreatePrescriptionStepTwo({
	baseData,
	patientId,
	appointmentId,
	onBack,
	onClose,
}: {
	baseData: BaseData;
	patientId: number;
	appointmentId?: number | null;
	onBack: () => void;
	onClose: () => void;
}) {
	const { t } = useTranslation();
	const [showTooltip, setShowTooltip] = useState(false);
	const topRef = useRef<HTMLDivElement | null>(null);

	// Update the schema to remove durationType and add validation for max 30 days
	const prescriptionStepTwoSchema = prescriptionSchema(t);

	const form = useForm<PrescriptionFormData>({
		resolver: zodResolver(prescriptionStepTwoSchema),
		defaultValues: {
			drugName: "",
			dosage: "",
			unit: "mg",
			frequency: "" as any,
			startDate: new Date(),
			duration: "",
			durationType: DurationTypeEnum.Day, // Still keep but not shown in UI
			periodicity: PeriodicityEnum.EveryDay,
			intakeTimes: [],
			additionalNote: "",
		},
	});

	const {
		control,
		handleSubmit,
		reset,
		setValue,
		formState: { errors },
	} = form;

	const frequency = useWatch({ control, name: "frequency" });
	const intakeTimes = useWatch({ control, name: "intakeTimes" });
	const selectedDrug = useWatch({ control, name: "drugName" });
	const [drugList, setDrugList] = useState<DrugPrescription[]>([]);
	const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

	const { mutateAsync: createPrescription, isPending: isCreatingPrescription } =
		new PrescriptionsApi().useCreatePrescription();

	const { mutateAsync: editPrescription, isPending: isEditingPrescription } =
		new PrescriptionsApi().useEditPrescription();

	const isPending = isCreatingPrescription || isEditingPrescription;

	// Auto-populate intake times based on frequency
	useEffect(() => {
		if (!frequency) return;

		const getTimesForFrequency = (freq: string): string[] => {
			switch (freq) {
				case "1x":
					return ["08:00"];
				case "2x":
					return ["08:00", "20:00"];
				case "3x":
					return ["08:00", "13:00", "20:00"];
				case "4x":
					return ["08:00", "13:00", "17:00", "21:00"];
				case "5x":
					return ["08:00", "12:00", "16:00", "20:00", "23:00"];
				default:
					return [];
			}
		};

		const times = getTimesForFrequency(frequency);
		setValue("intakeTimes", times);

		// Show tooltip when times are populated
		if (times.length > 0) {
			setShowTooltip(true);
			const timer = setTimeout(() => {
				setShowTooltip(false);
			}, 3000);
			return () => clearTimeout(timer);
		}
	}, [frequency, setValue]);

	const handleBackClick = () => {
		reset();
		onBack();
	};

	const handleAddDrug = (data: PrescriptionFormData) => {
		const newDrug = transformFormDataToDrugPrescription(data)[0];

		const isDuplicate = drugList.some(
			(drug) => drug.drug_name.toLowerCase() === newDrug.drug_name.toLowerCase(),
		);

		if (isDuplicate) {
			toast.error(t("dashboard.prescriptions.added_duplicate"));
			return;
		}

		setDrugList((prev) => {
			const next = [...prev, newDrug];
			setHighlightIndex(next.length - 1);
			return next;
		});

		// Remove highlight after animation
		setTimeout(() => {
			setHighlightIndex(null);
		}, 1300);

		// Reset only drug-related fields
		reset({
			...form.getValues(),
			drugName: "",
			dosage: "",
			frequency: "" as any,
			intakeTimes: [],
			duration: "",
			additionalNote: "",
		});
		topRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start",
		});

		toast.success(t("dashboard.prescriptions.added_success"));
	};

	/**
	 * Transforms form data to DrugPrescription format for API
	 */
	const transformFormDataToDrugPrescription = (
		data: PrescriptionFormData,
	): DrugPrescription[] => {
		// Get duration value, default to 0 if empty
		const durationValue = Number.parseInt(data.duration, 10) || 0;

		// Transform intake times to DrugTakeTime format
		const take_times: DrugTakeTime[] = (data.intakeTimes || []).map((time) => ({
			take_time: time,
			drug_dose: Number.parseFloat(data.dosage) || 0,
			dose_unit: data.unit,
		}));

		// Format start date to ISO string
		const start_date = format(data.startDate, "yyyy-MM-dd'T'HH:mm:ss");

		// Return as an array with one drug prescription
		// take_periodicity is always 1 (every day)
		return [
			{
				drug_name: data.drugName,
				start_date,
				take_times,
				course_duration: durationValue, // Only days, no conversion needed
				number_of_take_times: (data.intakeTimes || []).length,
				take_periodicity: 1, // Always 1 (every day)
			},
		];
	};

	const onSubmit = async (data: PrescriptionFormData) => {
		try {
			// Step 1: Create the prescription (plan)
			const createRequest: CreatePrescriptionRequest = {
				appointmentId: appointmentId || null,
				patientId,
				plan: baseData.diagnosis,
			};

			console.log("Creating prescription with request:", createRequest);
			console.log("Form data:", data);

			const createResponse = await createPrescription(createRequest);

			console.log("Create prescription response:", createResponse);

			// ApiResponse wraps the data in an 'object' property
			const prescriptionData =
				(createResponse as any)?.object || createResponse?.data;

			console.log("Prescription data extracted:", prescriptionData);

			if (!prescriptionData?.id) {
				console.error(
					"Failed to get prescription ID from response:",
					createResponse,
				);
				throw new Error("Failed to create prescription - no ID returned");
			}

			const prescriptionId = prescriptionData.id;
			console.log("Prescription created with ID:", prescriptionId);

			// Step 2: Add drug prescriptions to the created prescription
			const drugPrescriptions = drugList;

			console.log("Transformed drug prescription:", drugPrescriptions);
			console.log(
				"Drug prescription stringified:",
				JSON.stringify(drugPrescriptions, null, 2),
			);

			const editRequest: EditPrescriptionRequest = {
				appointmentId: appointmentId || null,
				appointmentPrescriptionId: prescriptionId,
				drugPrescriptions: drugPrescriptions,
			};

			console.log("Adding drug prescription with request:", editRequest);
			console.log(
				"Edit request stringified:",
				JSON.stringify(editRequest, null, 2),
			);

			await editPrescription(editRequest);

			toast.success(
				t("dashboard.prescriptions.save_success") ||
					"Prescription created successfully",
			);
			onClose();
		} catch (error) {
			console.error("Error creating prescription:", error);

			let errorMessage =
				t("dashboard.prescriptions.save_error") || "Failed to create prescription";

			if ((error as any)?.response?.data) {
				const backendError = (error as any).response.data;
				console.error("Backend error:", backendError);

				if (backendError.message) {
					errorMessage = `Error: ${backendError.message}`;
				}

				// Handle specific backend errors
				if (
					backendError.status === 5000 ||
					backendError.statusName === "internal_error"
				) {
					errorMessage = "Server error. Please contact support or try again later.";
					console.error("Backend internal error - check server logs for details");
				}
			}

			toast.error(errorMessage);
		}
	};

	const handleDrugSelect = (drugName: string) => {
		setValue("drugName", drugName);
	};

	return (
		<FormProvider {...form}>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="overflow-auto max-h-[80vh] pr-2 space-y-2"
			>
				{/* Summary */}
				<div className="rounded-[20px] border border-gray-200 dark:border-gray-700 p-6 text-sm space-y-3">
					<div>
						<p className="text-muted-foreground">
							{t("dashboard.prescriptions.consultation-date")}
						</p>
						<p className="font-medium">
							{baseData.consultationDate
								? formatDateLocal(baseData.consultationDate)
								: "-"}
						</p>
					</div>
					<div className="border-t border-gray-200 dark:border-gray-700" />
					<div>
						<p className="text-muted-foreground">
							{t("dashboard.prescriptions.diagnosis")}
						</p>
						<p className="font-medium">{baseData.diagnosis || "-"}</p>
					</div>
				</div>
				<div ref={topRef} className="h-0 w-0 overflow-hidden" />

				<div className="space-y-6">
					{/* Drug List */}
					{drugList.length > 0 && (
						<div className="rounded-[16px] border border-gray-200 p-4 space-y-2">
							<h3 className="text-sm font-semibold">
								{t("dashboard.prescriptions.added-drugs")}
							</h3>

							{drugList.map((drug, index) => (
								<div
									key={index}
									className={cn(
										"flex items-center justify-between text-sm rounded-lg px-3 py-2 transition-colors duration-1000",
										index === highlightIndex
											? "bg-emerald-50 ring-1 ring-emerald-100"
											: "bg-gray-50",
									)}
								>
									<div className="flex gap-3 items-center">
										<span className="text-muted-foreground w-5">{index + 1}.</span>
										<span className="font-medium truncate max-w-[260px]">
											{drug.drug_name}
										</span>
									</div>

									<button
										type="button"
										onClick={() =>
											setDrugList((prev) => prev.filter((_, i) => i !== index))
										}
										className="text-red-500 hover:text-red-700"
									>
										✕
									</button>
								</div>
							))}
						</div>
					)}

					{/* Medication - Updated with DrugSearchInput component */}
					<div className="space-y-2">
						<h2 className="font-semibold mb-2">
							{t("dashboard.prescriptions.medication")}
						</h2>
						<label className="text-sm font-medium">
							{t("dashboard.prescriptions.drug-name")}
						</label>
						<DrugSearchInput
							onDrugSelect={handleDrugSelect}
							selectedDrug={selectedDrug}
							isPending={isPending}
						/>
					</div>

					{/* Dosage */}
					<div className="space-y-2">
						<label
							className={cn("text-sm font-medium", errors.dosage && "text-red-500")}
						>
							{t("dashboard.prescriptions.dosage")}
						</label>
						<div className="flex gap-2">
							<div className="flex-1 space-y-2">
								<Controller
									control={control}
									name="dosage"
									render={({ field }) => (
										<Input
											{...field}
											className="rounded-lg py-6"
											type="number"
											step="0.1"
											min="0.1"
											placeholder={t("dashboard.prescriptions.dosage-placeholder")}
											disabled={isPending}
										/>
									)}
								/>
								{errors.dosage && (
									<p className="text-sm text-red-500">{errors.dosage.message}</p>
								)}
							</div>
							<Controller
								control={control}
								name="unit"
								render={({ field }) => (
									<Select
										value={field.value}
										onValueChange={field.onChange}
										disabled={isPending}
									>
										<SelectTrigger className="w-36 rounded-lg py-6">
											<SelectValue placeholder="mg" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="mg">{t("dashboard.prescriptions.mg")}</SelectItem>
											<SelectItem value="ml">{t("dashboard.prescriptions.ml")}</SelectItem>
										</SelectContent>
									</Select>
								)}
							/>
						</div>
					</div>

					{/* Frequency */}
					<div className="space-y-2">
						<label className="text-sm font-medium">
							{t("dashboard.prescriptions.frequency")}
						</label>
						<Controller
							control={control}
							name="frequency"
							render={({ field }) => (
								<Select
									value={field.value || ""}
									onValueChange={field.onChange}
									disabled={isPending}
								>
									<SelectTrigger className="w-full px-4 py-6 rounded-xl border border-gray-200 bg-white text-sm">
										<SelectValue
											placeholder={t("dashboard.prescriptions.frequency-placeholder")}
										/>
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="1x">{t("dashboard.prescriptions.1x")}</SelectItem>
										<SelectItem value="2x">{t("dashboard.prescriptions.2x")}</SelectItem>
										<SelectItem value="3x">{t("dashboard.prescriptions.3x")}</SelectItem>
										<SelectItem value="4x">{t("dashboard.prescriptions.4x")}</SelectItem>
										<SelectItem value="5x">{t("dashboard.prescriptions.5x")}</SelectItem>
									</SelectContent>
								</Select>
							)}
						/>
						{errors.frequency && (
							<p className="text-sm text-red-500">{errors.frequency.message}</p>
						)}
					</div>

					{/* Intake Times */}
					<div className="space-y-3">
						<label className="text-sm font-medium">
							{t("dashboard.prescriptions.intake-time")}
						</label>
						<div className="grid grid-cols-3 gap-3">
							{intakeTimes?.map((_, index) => (
								<div key={index} className="relative">
									<div className="flex items-center gap-3">
										<div className="w-full flex justify-center gap-2 py-3 rounded-xl border border-gray-200 bg-white">
											<Controller
												control={control}
												name={`intakeTimes.${index}`}
												render={({ field }) => (
													<GroupTimePicker
														date={field.value}
														setDate={(newTime) => {
															field.onChange(newTime || "00:00");
														}}
													/>
												)}
											/>
										</div>
									</div>
									{/* Tooltip - only show for first item and for 3 seconds */}
									{index === 0 && showTooltip && (
										<div className="absolute -top-12 left-4 z-10 animate-in fade-in slide-in-from-bottom-2 duration-200">
											<div className="bg-slate-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
												{t("dashboard.prescriptions.double-click-to-edit")}
												<div className="absolute -bottom-1 left-6 w-2 h-2 bg-slate-900 transform rotate-45" />
											</div>
										</div>
									)}
								</div>
							))}
						</div>
						{errors.intakeTimes && (
							<p className="text-sm text-red-500">{errors.intakeTimes.message}</p>
						)}
					</div>

					{/* Start Date */}
					<div className="space-y-2">
						<label className="text-sm font-medium">
							{t("dashboard.prescriptions.select-start-date")}
						</label>
						<Controller
							control={control}
							name="startDate"
							render={({ field }) => (
								<DatePicker
									className="w-full rounded-xl"
									selected={field.value}
									onSelect={(date) => field.onChange(date || undefined)}
									placeholderText={t("dashboard.prescriptions.start-date-placeholder")}
									variant="secondary"
									disabled={isPending}
								/>
							)}
						/>
						{errors.startDate && (
							<p className="text-sm text-red-500">{errors.startDate.message}</p>
						)}
					</div>

					{/* Duration - Only days, max 30 days */}
					<div className="space-y-2">
						<label className="text-sm font-medium">
							{t("dashboard.prescriptions.duration")} (
							{t("dashboard.prescriptions.days")})
						</label>
						<div className="space-y-2">
							<Controller
								control={control}
								name="duration"
								render={({ field }) => (
									<div className="relative">
										<Input
											{...field}
											type="number"
											min="0"
											max="30"
											className="rounded-xl py-6 pr-12"
											placeholder={
												t("dashboard.prescriptions.duration-placeholder") ||
												"Number of days (0-30)"
											}
											disabled={isPending}
											onChange={(e) => {
												const value = e.target.value;
												// Allow empty value or numbers 0-30
												if (value === "" || (Number(value) >= 0 && Number(value) <= 30)) {
													field.onChange(value);
												}
											}}
										/>
										<div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
											{t("dashboard.prescriptions.days")}
										</div>
									</div>
								)}
							/>
							<div className="text-xs text-muted-foreground">
								{`*${t("dashboard.prescriptions.duration-help")}` ||
									"Enter 0 for no specific duration, max 30 days"}
							</div>
							{errors.duration && (
								<p className="text-sm text-red-500">{errors.duration.message}</p>
							)}
						</div>
					</div>

					{/* Additional Note */}
					<div className="space-y-2">
						<label className="text-sm font-medium">
							{t("dashboard.prescriptions.additional-note")}
						</label>
						<Controller
							control={control}
							name="additionalNote"
							render={({ field }) => (
								<Textarea
									{...field}
									className="rounded-xl min-h-[100px]"
									placeholder={t("dashboard.prescriptions.diagnosis-placeholder")}
									resize="none"
									disabled={isPending}
								/>
							)}
						/>
					</div>

					<Button
						type="button"
						className="w-full rounded-xl py-6 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
						onClick={() => handleAddDrug(form.getValues())}
						disabled={isPending}
					>
						+ {t("dashboard.prescriptions.add-drug")}
					</Button>

					<div className="flex flex-col gap-2">
						<Button
							type="submit"
							className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-6"
							disabled={isPending || drugList.length === 0}
						>
							{isPending
								? t("common.processing")
								: t("dashboard.prescriptions.create-prescription")}
						</Button>

						{drugList.length === 0 && (
							<p className="text-xs text-center text-muted-foreground">
								{t("dashboard.prescriptions.add-at-least-one-drug")}
							</p>
						)}
					</div>

					<button
						type="button"
						onClick={handleBackClick}
						className="w-full text-center text-sm text-muted-foreground"
						disabled={isPending}
					>
						{t("common.back")}
					</button>
				</div>
			</form>
		</FormProvider>
	);
}
