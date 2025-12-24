import { useTranslation } from "react-i18next";
import { useDoctorStore } from "../_store/doctor-store";

export default function DoctorAbout({ className }: { className?: string }) {
	const { t } = useTranslation();
	const { selectedDoctor } = useDoctorStore();

	if (!selectedDoctor) {
		return null;
	}

	const aboutSelf = selectedDoctor?.aboutSelf;
	const workPlaces = selectedDoctor?.workPlaces;
	const education = selectedDoctor?.education;

	return (
		<div className={className}>
			{aboutSelf && (
				<div className="mb-8">
					<h2 className="text-bold sm:text-base md:text-lg font-bold font-montserrat leading-tight mb-4 text-specialist-text">
						{t("landing-parts.doctor-profile.about-doctor.title")}
					</h2>
					<p className="text-specialist-text font-montserrat text-sm leading-[22px] whitespace-pre-line">
						{aboutSelf}
					</p>
				</div>
			)}

			{education && (
				<div className="mb-8">
					<h2 className="text-base sm:text-base md:text-lg font-bold font-montserrat leading-tight mb-4 text-specialist-text">
						{t("landing-parts.doctor-profile.about-doctor.education")}
					</h2>
					<p className="text-specialist-text font-montserrat text-sm leading-5 whitespace-pre-line">
						{education}
					</p>
				</div>
			)}

			{workPlaces && (
				<div>
					<h2 className="text-base sm:text-lg md:text-lg font-bold font-montserrat leading-tight mb-4 text-specialist-text">
						{t("landing-parts.doctor-profile.about-doctor.work-history")}
					</h2>
					<p className="text-specialist-text font-montserrat text-sm leading-5 whitespace-pre-line">
						{workPlaces}
					</p>
				</div>
			)}
		</div>
	);
}
