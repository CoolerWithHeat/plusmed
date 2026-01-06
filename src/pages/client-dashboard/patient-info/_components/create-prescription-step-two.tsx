import { useState } from "react";
import { Button } from "@/components";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { formatDateLocal } from "@/utils/date-format";
import { ChevronDown } from "lucide-react";
import { SelectIcon } from "@radix-ui/react-select";
import { DatePicker } from "@/components/ui/date-picker/date-picker";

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

    // Local state for selects (unit and frequency)
    const [unit, setUnit] = useState<string>("mg");
    const [frequency, setFrequency] = useState<string | undefined>(undefined);
    const [startDate, setStartDate] = useState<Date | null>(null);

    const [intakeTime, setIntakeTime] = useState<string | undefined>(undefined);
    const [duration, setDuration] = useState<string>("");
    return (
        <div className="space-y-6 overflow-auto max-h-[70vh] pr-2">
            {/* Summary */}
            <div className="rounded-[20px] border border-gray-200 dark:border-gray-700 p-6 text-sm">
                <p className="text-muted-foreground">
                    {t("dashboard.prescriptions.consultation-date")}
                </p>
                <p className="font-large">
                    {baseData.consultationDate
                        ? formatDateLocal(baseData.consultationDate)
                        : "-"}
                </p>
                <p className="border-t border-gray-200 dark:border-gray-700 my-3"></p>
                <p className="mt-2 text-muted-foreground">
                    {t("dashboard.prescriptions.diagnosis")}
                </p>
                <p className="font-large">{baseData.diagnosis || "-"}</p>
            </div>

            <div>
                <h2 className="font-semibold mb-2">
                    {t("dashboard.prescriptions.medication")}
                </h2>
                <label className="text-sm font-medium">
                    {t("dashboard.prescriptions.drug-name")}
                </label>
                <Input
                    className="bg-muted rounded-lg"
                    placeholder={t("dashboard.prescriptions.drug-name-placeholder")}
                />
            </div>

            <div className="flex gap-2">
                <Input
                    className="bg-muted rounded-lg"
                    type="number"
                    placeholder={t("dashboard.prescriptions.dosage-placeholder")}
                />
                <Select value={unit} onValueChange={setUnit}>
                    <SelectTrigger className="w-24 rounded-lg">
                        <SelectValue placeholder="mg" />
                        <SelectIcon>
                            <ChevronDown className="w-4 h-4" />
                        </SelectIcon>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="mg">{t("dashboard.prescriptions.mg")}</SelectItem>
                        <SelectItem value="ml">{t("dashboard.prescriptions.ml")}</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-800 mb-2">
                    {t("dashboard.prescriptions.frequency")}
                </label>

                <Select value={frequency} onValueChange={setFrequency}>
                    <SelectTrigger
                        className="
              flex items-center justify-between
              w-full px-4 py-6
              rounded-xl
              border border-gray-200
              bg-white
              text-sm text-slate-800
              placeholder:text-slate-400
              focus:outline-none focus:ring-0
            "
                    >
                        <SelectValue placeholder={t("dashboard.prescriptions.frequency-placeholder")} />

                    </SelectTrigger>

                    <SelectContent className="mt-2">
                        <SelectItem value="1x">{t("dashboard.prescriptions.1x")}</SelectItem>
                        <SelectItem value="2x">{t("dashboard.prescriptions.2x")}</SelectItem>
                        <SelectItem value="3x">{t("dashboard.prescriptions.3x")}</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Select start Date */}
            <div>
                <label className="text-sm font-medium">
                    {t("dashboard.prescriptions.select-start-date")}
                </label>

                <DatePicker
                    className="mt-1 w-full"
                    selected={startDate}
                    onSelect={(date) => setStartDate(date || null)}
                    placeholderText={t("dashboard.prescriptions.start-date-placeholder")}
                />
            </div>
            {/* Duration */}
            <div>
                <label className="text-sm font-medium">
                    {t("dashboard.prescriptions.duration")}
                </label>

                <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger className="mt-1 w-full">
                        <SelectValue
                            placeholder={t("dashboard.prescriptions.duration-placeholder")}
                        />
                    </SelectTrigger>

                    <SelectContent className="mt-2">
                        <SelectItem value="5 days">5 {t("dashboard.prescriptions.days")}</SelectItem>
                        <SelectItem value="10 days">10 {t("dashboard.prescriptions.days")}</SelectItem>
                        <SelectItem value="2 weeks">2 {t("dashboard.prescriptions.weeks")}</SelectItem>
                        <SelectItem value="1 month">1 {t("dashboard.prescriptions.month")}</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Intake Time */}
            <div>
                <label className="block text-sm font-medium text-slate-800 mb-2">
                    {t("dashboard.prescriptions.intake-time")}
                </label>

                <Select value={intakeTime} onValueChange={setIntakeTime}>
                    <SelectTrigger
                        className="
              flex items-center justify-between
              w-full px-4 py-6
              rounded-xl
              border border-gray-200
              bg-white
              text-sm text-slate-800
              placeholder:text-slate-400
              focus:outline-none focus:ring-0
            "
                    >
                        <SelectValue placeholder={t("dashboard.prescriptions.select-time")} />

                    </SelectTrigger>

                    <SelectContent className="mt-2">
                        <SelectItem value="morning">{t("dashboard.prescriptions.morning")}</SelectItem>
                        <SelectItem value="afternoon">{t("dashboard.prescriptions.afternoon")}</SelectItem>
                        <SelectItem value="evening">{t("dashboard.prescriptions.evening")}</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <Button variant="outline" className="w-full">
                {t("dashboard.prescriptions.add-medicine")}
            </Button>

            <Textarea placeholder={t("dashboard.prescriptions.additional-note")} />

            <Button className="w-full bg-red-600 hover:bg-red-700">
                {t("dashboard.prescriptions.create")}
            </Button>

            <button
                type="button"
                onClick={onBack}
                className="w-full text-center text-sm text-muted-foreground"
            >
                {t("common.back")}
            </button>
        </div>
    );
}