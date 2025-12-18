import { Star } from "lucide-react";

interface DoctorInfoCardProps {
	doctorName: string;
	doctorImage: string;
	specializations: string[];
	experience: string;
	rating: number;
	t: (key: string) => string;
}

export function DoctorInfoCard({
	doctorName,
	doctorImage,
	specializations,
	experience,
	rating,
	t,
}: DoctorInfoCardProps) {
	return (
		<div className="px-5 pb-4">
			<div className="flex gap-4">
				<img
					src={doctorImage}
					alt={doctorName}
					className="w-[100px] h-[120px] rounded-xl object-cover"
				/>
				<div className="flex-1">
					<div className="flex items-center justify-between pb-2 border-b">
						<h3 className="font-bold font-montserrat text-lg text-[#000D24]">
							{doctorName}
						</h3>
						<div className="flex items-center gap-1">
							<span className="text-sm font-medium">{rating}</span>
							<Star className="w-4 h-4 fill-danger text-danger" />
						</div>
					</div>
					<div className="flex flex-col mt-2">
						<p className="text-xs text-text-secondary font-montserrat font-semibold mt-1">
							{t("landing-parts.doctor-profile.specialization")}{" "}
							<span className="text-[#000D24]">{specializations.join(", ")}</span>
						</p>
						<p className="text-xs mt-2 text-text-secondary font-montserrat font-semibold">
							{t("landing-parts.doctor-profile.experience")}{" "}
							<span className="text-[#000D24]">{experience}</span>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
