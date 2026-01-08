import { useTranslation } from "react-i18next";
import type { IPrescription } from "@/types/_authenticated/patient";

interface PrescriptionCardProps {
	prescription: IPrescription;
}

export default function PrescriptionCard({
	prescription,
}: PrescriptionCardProps) {
	const { t } = useTranslation();

	return (
		<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
			<h3 className="text-base font-semibold text-gray-900 dark:text-white">
				{`Dr. ${prescription.doctorName || t("common.unknown-doctor")}`}
			</h3>

			{/* Diagnosis */}
			<div className="space-y-1">
				<p className="text-sm font-semibold text-primary">
					{t("dashboard.prescriptions.diagnosisTitle")}
				</p>
				<p className="text-xs text-gray-500 dark:text-gray-400">
					{prescription.plan || t("common.no-additional-notes")}
				</p>
			</div>

			{/* Medications */}
			{prescription.patientDrugPrescriptions &&
				prescription.patientDrugPrescriptions.length > 0 && (
					<div className="space-y-2 border-t border-gray-100 dark:border-gray-700 pt-2">
						{prescription.patientDrugPrescriptions.map((drug, idx) => (
							<div
								key={idx}
								className="space-y-2 border-t border-gray-100 dark:border-gray-700 pt-2"
							>
								{/* Drug Name */}
								<p className="font-semibold text-gray-900 dark:text-white">
									{drug.drugName}
								</p>

								{/* Drug Details */}
								<div className="space-y-1 text-sm">
									{drug.dosage && (
										<div className="flex justify-between">
											<span className="text-gray-600 dark:text-gray-400">
												{t("dashboard.prescriptions.quantity")}:
											</span>
											<span className="text-gray-900 dark:text-white">{drug.dosage}</span>
										</div>
									)}
									{drug.duration && (
										<div className="flex justify-between">
											<span className="text-gray-600 dark:text-gray-400">
												{t("dashboard.prescriptions.refills")}:
											</span>
											<span className="text-gray-900 dark:text-white">
												{drug.duration}
											</span>
										</div>
									)}
								</div>

								{/* Regime/Frequency */}
								{drug.frequency && (
									<div className="space-y-1">
										<p className="text-sm font-medium text-gray-700 dark:text-gray-300">
											{t("dashboard.prescriptions.regime")}
										</p>
										<div className="text-sm text-gray-600 dark:text-gray-400 space-y-0.5">
											{drug.frequency.split(",").map((time, timeIdx) => (
												<p key={timeIdx}>{time.trim()}</p>
											))}
										</div>
									</div>
								)}
							</div>
						))}
					</div>
				)}
		</div>
	);
}
