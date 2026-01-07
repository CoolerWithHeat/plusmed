// src/pages/client-dashboard/patient-info/_components/create-prescription-step-two.tsx
import { Button, Form } from "@/components";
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
import { formatDateLocal } from "@/utils/date-format";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { DurationTypeEnum, prescriptionSchema, type PrescriptionFormData } from "../prescription-schema";
import { DrugSearchInput } from "./drug-search-input";

export default function CreatePrescriptionStepTwo({
    baseData,
    onBack,
    onClose,
}: {
    baseData: any;
    onBack: () => void;
    onClose: () => void;
}) {
    const { t } = useTranslation();
    const [showTooltip, setShowTooltip] = useState(false);

    const prescriptionStepTwoSchema = prescriptionSchema(t);

    const form = useForm<PrescriptionFormData>({
        resolver: zodResolver(prescriptionStepTwoSchema),
        defaultValues: {
            drugName: "",
            dosage: "",
            unit: "mg",
            frequency: undefined,
            startDate: undefined,
            duration: "",
            durationType: DurationTypeEnum.Day,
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

    const onSubmit = (data: PrescriptionFormData) => {
        console.log("Prescription data:", { ...baseData, ...data });
        // Handle submission logic here
        onClose();
    };

    const handleDrugSelect = (drugName: string) => {
        setValue("drugName", drugName);
    };

    return (
        <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 overflow-auto max-h-[80vh] pr-2 py-6">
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

                {/* Medication - Updated with DrugSearchInput component */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        {t("dashboard.prescriptions.drug-name")}
                    </label>
                    <DrugSearchInput 
                        control={control}
                        onDrugSelect={handleDrugSelect}
                        selectedDrug={selectedDrug}
                        isPending={false}
                        error={errors.drugName}
                    />
                    {errors.drugName && (
                        <p className="text-sm text-red-500">{errors.drugName.message}</p>
                    )}
                </div>

                {/* Dosage */}
                <div className="space-y-2">
                    <label className={cn("text-sm font-medium", errors.dosage && "text-red-500")}>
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
                                        placeholder={t("dashboard.prescriptions.dosage-placeholder")}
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
                                <Select value={field.value} onValueChange={field.onChange}>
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
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger className="w-full px-4 py-6 rounded-xl border border-gray-200 bg-white text-sm">
                                    <SelectValue placeholder={t("dashboard.prescriptions.frequency-placeholder")} />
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
                                className="w-full py-6 rounded-xl"
                                selected={field.value}
                                onSelect={(date) => field.onChange(date || undefined)}
                                placeholderText={t("dashboard.prescriptions.start-date-placeholder")}
                                variant="secondary"
                            />
                        )}
                    />
                    {errors.startDate && (
                        <p className="text-sm text-red-500">{errors.startDate.message}</p>
                    )}
                </div>

                {/* Duration */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        {t("dashboard.prescriptions.duration")}
                    </label>
                    <div className="flex gap-2">
                        <div className="flex-1 space-y-2">
                            <Controller
                                control={control}
                                name="duration"
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        type="number"
                                        min={1}
                                        className="rounded-xl py-6"
                                        placeholder={t("dashboard.prescriptions.duration-placeholder")}
                                    />
                                )}
                            />
                            {errors.duration && (
                                <p className="text-sm text-red-500">{errors.duration.message}</p>
                            )}
                        </div>
                        <Controller
                            control={control}
                            name="durationType"
                            render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger className="w-[140px] rounded-xl py-6">
                                        <SelectValue placeholder={t("dashboard.prescriptions.day")} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="day">{t("dashboard.prescriptions.day")}</SelectItem>
                                        <SelectItem value="week">{t("dashboard.prescriptions.week")}</SelectItem>
                                        <SelectItem value="month">{t("dashboard.prescriptions.month")}</SelectItem>
                                        <SelectItem value="year">{t("dashboard.prescriptions.year")}</SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </div>
                </div>

                {/* Intake Times */}
                <div className="space-y-3">
                    <label className="text-sm font-medium">
                        {t("dashboard.prescriptions.intake-time")}
                    </label>
                    <div className="space-y-3">
                        {intakeTimes?.map((_, index) => (
                            <div key={index} className="relative">
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-200 bg-white">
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

                <Button type="button" className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-6">
                    {t("dashboard.prescriptions.add-new")}
                </Button>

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
                            />
                        )}
                    />
                </div>

                <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-6">
                    {t("dashboard.prescriptions.create")}
                </Button>

                <button
                    type="button"
                    onClick={handleBackClick}
                    className="w-full text-center text-sm text-muted-foreground"
                >
                    {t("common.back")}
                </button>
            </form>
        </Form>
    );
}