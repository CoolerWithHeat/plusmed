// src/pages/client-dashboard/patient-info/_components/create-prescription-step-two.tsx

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
	IPatientDrugPrescription,
	IPrescription,
} from "@/types/_authenticated/patient";
import type {
	CreatePrescriptionRequest,
	DrugPrescription,
	DrugTakeTime,
	EditPrescriptionRequest,
} from "@/types/_authenticated/prescriptions";
import {
	formatDateLocal,
	isValidDate,
	parseDDMMYYYY,
	toIsoWithoutMs,
} from "@/utils/date-format";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import z from "zod";
import {
	DurationTypeEnum,
	frequencyHelpers,
	normalizeUnit,
	PeriodicityEnum,
	prescriptionSchema,
	type PrescriptionFormData,
} from "../prescription-schema";
import type { BaseData } from "./create-prescription-dialog";
import { DrugSearchInput } from "./drug-search-input";
import { Pencil, Trash2 } from "lucide-react";

export default function CreatePrescriptionStepTwo({
	baseData,
	patientId,
	appointmentId,
	prescription,
	onBack,
	onClose,
}: {
	baseData: BaseData;
	patientId: number;
	appointmentId?: number | null;
	prescription?: IPrescription | null;
	onBack: () => void;
	onClose: () => void;
}) {
	const { t } = useTranslation();
	const [showTooltip, setShowTooltip] = useState(false);
	const topRef = useRef<HTMLDivElement | null>(null);
	const isEditMode = Boolean(prescription);

	const prescriptionStepTwoSchema = prescriptionSchema(t); // Call the function with t

	const form = useForm<PrescriptionFormData>({
		resolver: zodResolver(prescriptionStepTwoSchema),
		defaultValues: {
			drugName: "",
			dosage: "",
			unit: "mg",
			frequency: "1x",
			startDate: new Date(),
			duration: "",
			durationType: DurationTypeEnum.Day,
			periodicity: PeriodicityEnum.EveryDay,
			intakeTimes: [],
			additionalNote: isEditMode ? prescription?.additional_notes || "" : "",
		},
	});

	const {
		control,
		handleSubmit,
		reset,
		setValue,
		formState: { errors },
	} = form;
	const queryClient = useQueryClient();

	const selectedDrug = useWatch({ control, name: "drugName" });
	const [drugList, setDrugList] = useState<DrugPrescription[]>([]);
	
	const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

	const { mutateAsync: createPrescription, isPending: isCreatingPrescription } =
		new PrescriptionsApi().useCreatePrescription();

	const { mutateAsync: editPrescription, isPending: isEditingPrescription } =
		new PrescriptionsApi().useEditPrescription();

	const isPending = isCreatingPrescription || isEditingPrescription;
	const prevFrequency = useRef<string | null>(null);

	// Add this to watch all required fields
	const watched = useWatch({ control });
	const frequency = watched?.frequency;
	const intakeTimes = watched?.intakeTimes;
	const [editingIndex, setEditingIndex] = useState<number | null>(null);

	// Check if all required fields are filled
	const isAddDrugDisabled = useMemo(() => {
		return (
			!watched?.drugName?.trim() ||
			!watched?.dosage?.trim() ||
			!watched?.unit ||
			!watched?.frequency ||
			!watched?.startDate ||
			!watched?.duration?.trim() ||
			!watched?.intakeTimes?.length ||
			isPending
		);
	}, [watched, isPending]);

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

		// run only when frequency actually changes
		if (prevFrequency.current !== frequency) {
			const times = getTimesForFrequency(frequency);
			setValue("intakeTimes", times, { shouldDirty: true });

			if (times.length > 0) {
				setShowTooltip(true);
				setTimeout(() => setShowTooltip(false), 3000);
			}
		}

		prevFrequency.current = frequency;
	}, [frequency, setValue]);

	// Initialize drug list when in edit mode
	useEffect(() => {
		if (!prescription) return;

		const mappedDrugs = mapPatientDrugPrescriptions(
			prescription.patientDrugPrescriptions ?? [],
		);
		setDrugList(mappedDrugs);
	}, [prescription]);

	const handleBackClick = () => {
		reset();
		onBack();
	};

	const mapPatientDrugPrescriptions = (
		list: IPatientDrugPrescription[],
	): DrugPrescription[] => {
		return list.map((drug) => {
			// Parse the start_date from DD.MM.YYYY format and convert to ISO
			let start_date = drug.start_date;
			const parsedDate = parseDDMMYYYY(drug.start_date);
			if (parsedDate) {
				// Convert to ISO format without milliseconds: "2026-01-10T09:43:24"
				start_date = toIsoWithoutMs(parsedDate);
			}

			return {
				drug_name: drug.drug_name,
				start_date,
				course_duration: drug.course_duration,
				number_of_take_times: drug.number_of_take_times,
				take_periodicity: drug.take_periodicity,
				take_times: drug.take_times.map((t) => ({
					take_time: t.take_time,
					drug_dose: Number(t.drug_dose),
					dose_unit: t.dose_unit,
				})),
			};
		});
	};

	const handleAddDrug = async () => {
		try {
			// Validate all fields
			const isValid = await form.trigger();

			if (!isValid) {
				toast.error(t("dashboard.prescriptions.form-validation-error"));
				return;
			}

			// Get validated data
			const data = form.getValues();

			// Double-check with Zod schema
			prescriptionStepTwoSchema.parse(data);

			const newDrug = transformFormDataToDrugPrescription(data)[0];

			const isDuplicate = drugList.some(
				(drug) => drug.drug_name.toLowerCase() === newDrug.drug_name.toLowerCase(),
			);

			if (isDuplicate) {
				toast.error(t("dashboard.prescriptions.added_duplicate"));
				return;
			}

			// Add to list
			setDrugList((prev) => {
				const next = [...prev, newDrug];
				setHighlightIndex(next.length - 1);
				return next;
			});

			// Remove highlight after animation
			setTimeout(() => {
				setHighlightIndex(null);
			}, 1300);

			// Reset form fields (keep non-drug fields)
			reset({
				...data,
				drugName: "",
				dosage: "",
				frequency: "1x",
				intakeTimes: [],
				duration: "",
				additionalNote: "",
			});

			if (topRef.current) {
				requestAnimationFrame(() => {
					topRef.current?.scrollIntoView({
						behavior: "smooth",
						block: "start",
					});
				});
			}

			toast.success(t("dashboard.prescriptions.added_success"));
		} catch (error) {
			if (error instanceof z.ZodError) {
				// Show first validation error
				const firstError = error.issues[0]; // ✅ CORRECT: Use 'issues' property
				toast.error(firstError.message);
			} else {
				console.error("Error adding drug:", error);
				toast.error(t("dashboard.prescriptions.add-drug-error"));
			}
		}
	};
	/**
	 * Transforms form data to DrugPrescription format for API
	 * IMPORTANT: Field order must match exactly what backend expects
	 */
	const transformFormDataToDrugPrescription = (
		data: PrescriptionFormData,
	): DrugPrescription[] => {
		// Get duration value, default to 0 if empty
		const durationValue = Number.parseInt(data.duration, 10) || 0;

		// Format start date to ISO format without milliseconds and timezone
		// Backend expects format like: "2026-01-10T09:43:24"
		const start_date = toIsoWithoutMs(data.startDate);

		// Map frequency to number of take times
		const frequencyToTakeTimesMap: Record<
			PrescriptionFormData["frequency"],
			number
		> = {
			"1x": 1,
			"2x": 2,
			"3x": 3,
			"4x": 4,
			"5x": 5,
		};

		// Transform intake times to DrugTakeTime format
		// IMPORTANT: Field order must match backend expectations: take_time, drug_dose, dose_unit
		const take_times: DrugTakeTime[] = (data.intakeTimes || []).map((time) => ({
			take_time: time,
			drug_dose: Number.parseFloat(data.dosage) || 0,
			dose_unit: data.unit,
		}));

		// Return as an array with one drug prescription
		// IMPORTANT: Field order must match backend expectations
		// Order: drug_name, start_date, course_duration, number_of_take_times, take_periodicity, take_times
		return [
			{
				drug_name: data.drugName,
				start_date,
				course_duration: durationValue,
				number_of_take_times: frequencyToTakeTimesMap[data.frequency],
				take_periodicity: 1,
				take_times,
			},
		];
	};

	const onSubmit = async () => {
		try {
			// If we're in the middle of editing a drug, update it first
			if (editingIndex !== null) {
				await handleUpdateDrug();
				// Don't proceed with prescription save yet - let user press Save Changes again
				return;
			}

			if (isEditMode && prescription) {

				const payload: EditPrescriptionRequest = {
					appointmentPrescriptionId: prescription.id,
					drugPrescriptions: drugList,
				};

				await editPrescription(payload, {
					onSuccess: () => {
						queryClient?.invalidateQueries({ queryKey: ["patient-profile"] });
						toast.success(t("common.updated-successfully"));
						onClose();
					},
				});

			} else {
				// Step 1: Create the prescription (plan)
				const createRequest: CreatePrescriptionRequest = {
					appointmentId: appointmentId || null,
					patientId,
					plan: baseData.diagnosis,
				};

				const createResponse = await createPrescription(createRequest);

				// Handle ApiResponse wrapper
				let prescriptionData: { id?: number } | undefined;
				if (createResponse && typeof createResponse === "object") {
					// Check if response has 'object' property (ApiResponse wrapper)
					if ("object" in createResponse) {
						prescriptionData = (createResponse as { object?: { id?: number } })
							.object;
					} else if ("data" in createResponse) {
						prescriptionData = (createResponse as { data?: { id?: number } }).data;
					} else if ("id" in createResponse) {
						prescriptionData = createResponse as { id?: number };
					}
				}

				if (!prescriptionData?.id) {
					throw new Error("Failed to create prescription - no ID returned");
				}

				const prescriptionId = prescriptionData.id;

				// Step 2: Add drug prescriptions to the created prescription
				// Match the working API format - only send required fields
				const editRequest: EditPrescriptionRequest = {
					appointmentPrescriptionId: prescriptionId,
					drugPrescriptions: drugList,
				};

				await editPrescription(editRequest);

				toast.success(
					t("dashboard.prescriptions.save_success") ||
						"Prescription created successfully",
				);
				onClose();
			}
		} catch (error: unknown) {
			console.error("Error creating prescription:", error);

			let errorMessage =
				t("dashboard.prescriptions.save_error") || "Failed to create prescription";

			if (error && typeof error === "object" && "response" in error) {
				const errorObj = error as { response?: { data?: unknown } };
				const backendError = errorObj.response?.data;
				if (backendError && typeof backendError === "object") {
					console.error("Backend error:", backendError);

					const backendErrorObj = backendError as {
						message?: string;
						status?: number;
						statusName?: string;
					};

					if (backendErrorObj.message) {
						errorMessage = `Error: ${backendErrorObj.message}`;
					}

					// Handle specific backend errors
					if (
						backendErrorObj.status === 5000 ||
						backendErrorObj.statusName === "internal_error"
					) {
						errorMessage = "Server error. Please contact support or try again later.";
					}
				}
			}

			toast.error(errorMessage);
		}
	};

	const handleDrugSelect = (drugName: string) => {
		setValue("drugName", drugName);
	};

	const handleUpdateDrug = async () => {
		if (editingIndex === null) return;

		try {

			const isValid = await form.trigger();

			if (!isValid) {
				toast.error(t("dashboard.prescriptions.form-validation-error"));
				return;
			}

			const data = form.getValues();

			// Double-check with Zod
			prescriptionStepTwoSchema.parse(data);

			const updatedDrug = transformFormDataToDrugPrescription(data)[0];

			const isDuplicate = drugList.some(
				(drug, idx) =>
					drug.drug_name.toLowerCase() === updatedDrug.drug_name.toLowerCase() &&
					idx !== editingIndex,
			);

			if (isDuplicate) {
				toast.error(t("dashboard.prescriptions.added_duplicate"));
				return;
			}

			setDrugList((prev) => {
				const next = [...prev];
				next[editingIndex] = updatedDrug;
				return next;
			});

			setEditingIndex(null);

			// Reset form with proper default values
			reset({
				drugName: "",
				dosage: "",
				unit: "mg",
				frequency: "1x",
				startDate: new Date(),
				duration: "",
				durationType: DurationTypeEnum.Day,
				periodicity: PeriodicityEnum.EveryDay,
				intakeTimes: [],
				additionalNote: watched?.additionalNote || "",
			});

			toast.success(t("dashboard.prescriptions.updated_success"));
		} catch (error) {
			console.error("Update error details:", error);
			if (error instanceof z.ZodError) {
				console.error("Zod validation errors:", error.issues);
				toast.error(
					error.issues[0]?.message ||
						t("dashboard.prescriptions.form-validation-error"),
				);
			} else {
				console.error("Error updating drug:", error);
				toast.error(t("dashboard.prescriptions.add-drug-error"));
			}
		}
	};

	const handleEditDrug = (drug: DrugPrescription, index: number) => {
		console.log("Editing drug:", drug);

		setEditingIndex(index);

		// Parse the start_date which comes in DD.MM.YYYY format from backend
		let parsedStartDate: Date = new Date();

		if (drug.start_date) {
			// Try parsing as DD.MM.YYYY format first
			const parsedDate = parseDDMMYYYY(drug.start_date);

			if (parsedDate && isValidDate(parsedDate)) {
				parsedStartDate = parsedDate;
			} else {
				// Fallback: try ISO format
				const isoDate = new Date(drug.start_date);
				if (isValidDate(isoDate)) {
					parsedStartDate = isoDate;
				}
			}
		}

		const formData = {
			drugName: drug.drug_name,
			dosage: String(drug.take_times[0]?.drug_dose ?? ""),
			unit: normalizeUnit(drug.take_times[0]?.dose_unit),
			frequency: frequencyHelpers.fromNumber(drug.number_of_take_times),
			startDate: parsedStartDate,
			duration: String(drug.course_duration),
			intakeTimes: drug.take_times.map((t) => t.take_time),
			additionalNote: watched?.additionalNote || "",
			durationType: DurationTypeEnum.Day,
			periodicity: PeriodicityEnum.EveryDay,
		};

		console.log("Form data to set:", formData);

		reset(formData);

		requestAnimationFrame(() => {
			topRef.current?.scrollIntoView({ behavior: "smooth" });
			// Check validation after reset
			setTimeout(() => {
				console.log("Form errors after reset:", form.formState.errors);
				form.trigger();
			}, 100);
		});
	};

	const handleFormSubmit = () => {
		if (drugList.length > 0) {
			onSubmit();
		} else {
			handleSubmit(() => onSubmit());
		}
	};

	return (
		<FormProvider {...form}>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					handleFormSubmit();
				}}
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
									<div className="flex gap-3 items-center flex-1 min-w-0">
										<span className="text-muted-foreground w-5 shrink-0">
											{index + 1}.
										</span>
										<span className="font-medium truncate">{drug.drug_name}</span>
									</div>

									<div className="flex gap-1 items-center shrink-0">
										<button
											type="button"
											onClick={() => handleEditDrug(drug, index)}
											className="p-1.5 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
											title={t("common.edit")}
										>
											<Pencil className="w-3 h-3" />
										</button>
										<button
											type="button"
											onClick={() =>
												setDrugList((prev) => prev.filter((_, i) => i !== index))
											}
											className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
											title={t("common.delete")}
										>
											<Trash2 className="w-3 h-3" />
										</button>
									</div>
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
							<span className="text-red-500 ml-1">*</span>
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
							<span className="text-red-500 ml-1">*</span>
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
							<span className="text-red-500 ml-1">*</span>
						</label>
						<Controller
							control={control}
							name="frequency"
							render={({ field }) => (
								<Select
									value={field.value}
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
							<span className="text-red-500 ml-1">*</span>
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
							<span className="text-red-500 ml-1">*</span>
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
									calendarDisabled={{ before: new Date() }}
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
							<span className="text-red-500 ml-1">*</span>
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
						onClick={editingIndex !== null ? handleUpdateDrug : handleAddDrug}
						disabled={isAddDrugDisabled}
					>
						{editingIndex !== null
							? t("dashboard.prescriptions.edit-drug")
							: `+ ${t("dashboard.prescriptions.add-drug")}`}
					</Button>

					<div className="flex flex-col gap-2">
						<Button
							type="submit"
							className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-6"
							disabled={isPending || drugList.length === 0}
						>
							{isPending
								? t("common.processing")
								: isEditMode
									? t("common.save-changes")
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
