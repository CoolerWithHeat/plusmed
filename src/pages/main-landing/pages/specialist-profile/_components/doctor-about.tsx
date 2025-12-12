import { useTranslation } from "react-i18next";
import { doctorAboutInfo } from "@/mock-data";

interface DoctorAboutProps {
	about?: {
		title: string;
		subtitle: string;
		description: string;
		services: string[];
		callToAction: string;
	};
	education?: {
		title: string;
		items: string[];
	};
	workHistory?: {
		title: string;
		items: string[];
	};
}

export default function DoctorAbout({
	about = doctorAboutInfo.about,
	education = doctorAboutInfo.education,
	workHistory = doctorAboutInfo.workHistory,
}: DoctorAboutProps) {
	const { t } = useTranslation();
	
	return (
		<div className="container px-12 py-6">
			<div className="mb-8">
				<h2 className="text-base sm:text-base md:text-lg font-bold font-montserrat leading-tight mb-4 text-sp-text">
					{t("landing-parts.doctor-profile.about-doctor.title")}
				</h2>
				<p className="text-sp-text font-montserrat text-sm leading-5 mb-4">
					{about.subtitle}
				</p>
				<p className="text-sp-text font-montserrat text-sm leading-[22px] mb-4">
					{about.description}
				</p>
				<div className="space-y-1 mb-2">
					{about.services.map((service, index) => (
						<p
							key={index}
							className="text-sp-text font-montserrat text-sm leading-5"
						>
							{service}
						</p>
					))}
				</div>
				<p className="text-sp-text font-montserrat text-sm leading-5">
					{about.callToAction}
				</p>
			</div>
			<div className="mb-8">
				<h2 className="text-base sm:text-base md:text-lg font-bold font-montserrat leading-tight mb-4 text-sp-text">
					{t("landing-parts.doctor-profile.about-doctor.education")}
				</h2>
				{education.items.map((item, index) => (
					<p
						key={index}
						className="text-sp-text font-montserrat text-sm leading-5"
					>
						{item}
					</p>
				))}
			</div>


			<div>
				<h2 className="text-base sm:text-lg md:text-[20px] font-bold font-montserrat leading-tight mb-4 text-sp-text">
					{t("landing-parts.doctor-profile.about-doctor.work-history")}
				</h2>
				{workHistory.items.map((item, index) => (
					<p
						key={index}
						className="text-sp-text font-montserrat text-sm leading-5"
					>
						{item}
					</p>
				))}
			</div>
		</div>
	);
}
