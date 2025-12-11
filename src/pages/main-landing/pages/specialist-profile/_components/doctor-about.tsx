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
	return (
		<div className="container px-12 py-6">
			<div className="mb-8">
				<h2 className="text-[16px] sm:text-[16px] md:text-[18px] font-bold font-montserrat leading-tight mb-4 text-sp-text">
					{about.title}
				</h2>
				<p className="text-sp-text font-montserrat text-[14px] leading-[20px] mb-4">
					{about.subtitle}
				</p>
				<p className="text-sp-text font-montserrat text-[14px] leading-[22px] mb-4">
					{about.description}
				</p>
				<div className="space-y-1 mb-2">
					{about.services.map((service, index) => (
						<p
							key={index}
							className="text-sp-text font-montserrat text-[14px] leading-[20px]"
						>
							{service}
						</p>
					))}
				</div>
				<p className="text-sp-text font-montserrat text-[14px] leading-[20px]">
					{about.callToAction}
				</p>
			</div>
			<div className="mb-8">
				<h2 className="text-[16px] sm:text-[16px] md:text-[18px] font-bold font-montserrat leading-tight mb-4 text-sp-text">
					{education.title}
				</h2>
				{education.items.map((item, index) => (
					<p
						key={index}
						className="text-sp-text font-montserrat text-[14px] leading-[20px]"
					>
						{item}
					</p>
				))}
			</div>

			{/* Work History Section */}
			<div>
				<h2 className="text-[16px] sm:text-[18px] md:text-[20px] font-bold font-montserrat leading-tight mb-4 text-sp-text">
					{workHistory.title}
				</h2>
				{workHistory.items.map((item, index) => (
					<p
						key={index}
						className="text-sp-text font-montserrat text-[14px] leading-[20px]"
					>
						{item}
					</p>
				))}
			</div>
		</div>
	);
}
