import { useTranslation } from "react-i18next";
import type { IPrescription } from "@/types/_authenticated/patient";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { capitalize } from "@/utils/capitalize-word";

interface PrescriptionCardProps {
	prescription: IPrescription;
}

export default function PrescriptionCard({
	prescription,
}: PrescriptionCardProps) {
	const { t } = useTranslation();

	// Check if there are any drug prescriptions
	const hasDrugPrescriptions = 
		prescription.patientDrugPrescriptions && 
		prescription.patientDrugPrescriptions.length > 0;

	return (
		<div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
			<h3 className="text-base font-semibold text-gray-900 dark:text-white">
				{`Dr. ${prescription.doctorName || "-"}`}
			</h3>

			{/* Diagnosis */}
			<div className="space-y-1">
				<p className="text-sm font-semibold text-primary">{capitalize(prescription.plan)}</p>
				<p className="text-xs text-gray-500 dark:text-gray-400">
					{prescription.additional_notes || "-"}
				</p>
			</div>

			{/* Medications - Show placeholder if no drugs */}
			<div className="border-t-2 border-gray-300 dark:border-gray-700 pt-2">
				{hasDrugPrescriptions ? (
					<div className="space-y-2">
						{prescription.patientDrugPrescriptions.map((drug, idx) => (
							<div key={idx} className="space-y-2 pb-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0 last:pb-0">
								{/* Drug Name */}
								<p className="font-semibold text-gray-900 dark:text-white">
									{drug.drug_name}
								</p>

								{/* Drug Details */}
								<div className="space-y-1 text-sm">
									<div className="grid grid-cols-2 gap-x-4">
										<div className="flex items-center">
											<span className="text-gray-600 dark:text-gray-400">
												{t("dashboard.prescriptions.duration")}:
											</span>
										</div>
										<div className="flex items-center">
											<span className="text-gray-900 dark:text-white font-semibold">
												{drug.course_duration} {t("dashboard.prescriptions.days")}
											</span>
										</div>

										<div className="flex items-center">
											<span className="text-gray-600 dark:text-gray-400">
												{t("dashboard.prescriptions.date")}:
											</span>
										</div>
										<div className="flex items-center">
											<span className="text-gray-900 dark:text-white font-semibold">
												{drug.start_date}
											</span>
										</div>

										<div className="flex items-center">
											<span className="text-gray-600 dark:text-gray-400">
												{t("dashboard.prescriptions.times-per-day")}:
											</span>
										</div>
										<div className="flex items-center">
											<span className="text-gray-900 dark:text-white font-semibold">
												{drug.number_of_take_times} {t("dashboard.prescriptions.times")}
											</span>
										</div>
									</div>
								</div>

								{/* Regime */}
								<div className="space-y-1">
									<p className="text-sm font-medium text-gray-700 dark:text-gray-300">
										{t("dashboard.prescriptions.regime")}
									</p>

									<div className="text-sm dark:text-gray-400 space-y-0.5 font-semibold">
										{drug.take_times.map((time, timeIdx) => (
											<p key={timeIdx}>
												{time.take_time} — {time.drug_dose}
												{time.dose_unit}
											</p>
										))}
									</div>
								</div>
							</div>
						))}
					</div>
				) : (
					<EmptyPlaceholder className="border-none bg-transparent p-4 h-auto min-h-[120px]">
						
						<EmptyPlaceholder.Description className="text-gray-500 dark:text-gray-400">
							{t("dashboard.prescriptions.no-medications-desc") || 
							 "No medications have been added to this prescription."}
						</EmptyPlaceholder.Description>
					</EmptyPlaceholder>
				)}
			</div>
		</div>
	);
}