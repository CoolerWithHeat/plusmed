import { MinusIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Clinic } from "@/types/clinic";

interface ClinicGuidanceProps {
	clinic: Clinic;
}

export default function ClinicDetailsGuidance({ clinic }: ClinicGuidanceProps) {
	const { t } = useTranslation();

	return (
		<div className="w-full h-300 md:h-full rounded-lg border border-[#aeadad80] p-5 space-y-3.5 ">
			<h2 className="text-sm font-bold font-sans">
				{t("landing-parts.clinics-details.name")}:{" "}
				<span className="ml-1 font-montserrat font-normal">{clinic?.name}</span>
			</h2>

			<div className="border-t w-full" />

			<h2 className="text-sm font-bold font-sans">
				{t("landing-parts.clinics-details.address")}:{" "}
				<span className="ml-1 font-montserrat font-normal">{clinic?.address}</span>
			</h2>

			<div className="border-t w-full" />

			<h2 className="text-sm font-bold font-sans flex flex-row">
				{t("landing-parts.clinics-details.landmark")}:{" "}
				<span className="ml-1 font-montserrat font-normal">
					{clinic?.landmark || <MinusIcon />}
				</span>
			</h2>

			<div className="border-t w-full" />

			<h2 className="text-sm font-bold font-sans">
				{t("landing-parts.clinics-details.work-hours")}:{" "}
				<span className="ml-1 font-montserrat font-normal">
					{clinic?.mode || "-"}
				</span>
			</h2>

			<div className="border-t w-full" />

			{clinic?.phone && (
				<h2 className="text-sm font-bold font-sans">
					{t("landing-parts.clinics-details.phone-number")}:
					<a
						href={`tel:${clinic.phone.replace(/\s+/g, "")}`}
						className="ml-1 font-montserrat font-normal hover:underline"
						aria-label={`Call ${clinic.phone}`}
					>
						{clinic.phone}
					</a>
				</h2>
			)}
		</div>
	);
}
