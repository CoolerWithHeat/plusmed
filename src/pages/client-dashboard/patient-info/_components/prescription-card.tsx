import { useState } from "react";
import { useTranslation } from "react-i18next";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { capitalize } from "@/utils/capitalize-word";
import { Button } from "@/components";
import PrescriptionDetailsDialog from "./prescription-details-dialog";
import { Pencil, Trash2 } from "lucide-react";
import type { IPrescription } from "@/types/_authenticated/patient";

interface PrescriptionCardProps {
	prescription: IPrescription;
	onEdit?: (prescription: IPrescription) => void;
	onDelete?: (id: number) => void;
}

export default function PrescriptionCard({
	prescription,
	onDelete,
	onEdit,
}: PrescriptionCardProps) {
	const { t } = useTranslation();
	const [open, setOpen] = useState(false);

	const drugs = prescription.patientDrugPrescriptions ?? [];
	const firstDrug = drugs[0];
	const hasMoreDrugs = drugs.length > 1;

	return (
		<>
			<div className="relative bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-3">
				<div className="absolute top-3 right-3 flex flex-col gap-1 opacity-70 hover:opacity-100">
					<Button size="icon" variant="ghost" onClick={() => onEdit?.(prescription)}>
						<Pencil className="w-4 h-4" />
					</Button>

					<Button
						size="icon"
						variant="ghost"
						className="text-red-500 hover:text-red-600"
						onClick={() => onDelete?.(prescription.id)}
					>
						<Trash2 className="w-4 h-4" />
					</Button>
				</div>

				<div className="relative group max-w-[calc(100%-3rem)]">
					<h3
						className="text-base font-semibold text-gray-900 dark:text-white truncate "
						title={
							prescription.doctorName
								? `Dr. ${prescription.doctorName}`
								: "No doctor name"
						}
					>
						{`Dr. ${prescription.doctorName || "-"}`}
					</h3>
					
				</div>

				{/* Diagnosis */}
				<div className="space-y-1">
					<p className="text-sm font-semibold text-primary">
						{capitalize(prescription.plan)}
					</p>
					<p className="text-xs text-gray-500 dark:text-gray-400">
						{prescription.additional_notes || "-"}
					</p>
				</div>

				{/* Drug info */}
				{firstDrug ? (
					<div className="space-y-3 border-t-2 pt-3">
						<p className="font-semibold">{firstDrug.drug_name}</p>

						<div className="grid grid-cols-2 text-sm gap-y-1">
							<span>{t("dashboard.prescriptions.duration")}:</span>
							<span className="font-semibold">
								{firstDrug.course_duration} {t("dashboard.prescriptions.days")}
							</span>

							<span>{t("dashboard.prescriptions.date")}:</span>
							<span className="font-semibold">{firstDrug.start_date}</span>

							<span>{t("dashboard.prescriptions.times-per-day")}:</span>
							<span className="font-semibold">{firstDrug.number_of_take_times}</span>
						</div>

						<div>
							<p className="text-sm font-medium">
								{t("dashboard.prescriptions.regime")}
							</p>
							<div className="text-sm font-semibold">
								{firstDrug.take_times.map((t, i) => (
									<p key={i}>
										{t.take_time} — {t.drug_dose}
										{t.dose_unit}
									</p>
								))}
							</div>
						</div>
					</div>
				) : (
					<EmptyPlaceholder className="border-none bg-transparent p-4">
						<EmptyPlaceholder.Description>
							{t("dashboard.prescriptions.no-medications-desc")}
						</EmptyPlaceholder.Description>
					</EmptyPlaceholder>
				)}

				{/* Show more */}
				{hasMoreDrugs && (
					<div className="absolute bottom-0 left-0 w-full pt-8">
						<div className="bg-gradient-to-t from-gray-50 dark:from-gray-800 to-transparent h-10" />
						<Button
							variant="ghost"
							className="w-full bg-muted hover:bg-gray-300 rounded-none rounded-b-lg"
							onClick={() => setOpen(true)}
						>
							{t("common.show-more")}
						</Button>
					</div>
				)}
			</div>

			<PrescriptionDetailsDialog
				open={open}
				onClose={() => setOpen(false)}
				prescription={prescription}
			/>
		</>
	);
}
