import { Mars, Venus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LANGUAGES } from "@/constants/locale";
import { defaultDoctorProfile } from "@/mock-data";
import UserProfileActions from "./user-profile-actions";

interface TimeSlot {
	time: string;
	isBooked: boolean;
}

interface DoctorProfileProps {
	name: string;
	imageUrl?: string;
	gender: "male" | "female";
	specializations: string[];
	experience: string;
	consultationPrice: {
		duration: string;
		amount: number;
		currency: string;
	};
	timeSlots: TimeSlot[];
	lastUpdated: string;
	onShare?: () => void;
	onMessage?: () => void;
	onBookAppointment?: () => void;
}

export default function UserProfile({
	name = defaultDoctorProfile.name,
	imageUrl,
	gender = defaultDoctorProfile.gender,
	specializations = defaultDoctorProfile.specializations,
	experience = defaultDoctorProfile.experience,
	consultationPrice = defaultDoctorProfile.consultationPrice,
	timeSlots = [],
	lastUpdated = defaultDoctorProfile.lastUpdated,
	onShare,
	onMessage,
	onBookAppointment,
}: DoctorProfileProps) {
	const { t } = useTranslation();

	return (
		<div className="container pb-4 px-4 lg:px-6">
			<div className="mx-auto">
				<div className="flex flex-col lg:grid lg:grid-cols-[300px_1fr] gap-8">
					<div className="w-full flex flex-col items-center lg:items-start">
						<div className="bg-white rounded-2xl w-full max-w-[300px] p-6">
							<h1 className="text-[24px] font-bold font-montserrat leading-[29px] mb-6 text-center lg:text-left">
								{name}
							</h1>
							<div className="mb-[10px] flex justify-center lg:justify-start">
								<img
									width={160}
									height={160}
									src={imageUrl || "/placeholder-doctor.png"}
									alt={name}
									className="rounded-xl object-cover"
								/>
							</div>
							<div className="flex mb-8 gap-2 justify-center lg:justify-start">
								<Badge className="flex items-center gap-2 w-40 bg-vibe-pure-pink text-primary hover:bg-vibe-pure-pink px-6 py-2 rounded-lg border-0 [&>svg]:size-6">
									{gender === "male" ? <Mars size={20} /> : <Venus size={20} />}
									<p className="font-semibold font-montserrat text-base">
										{gender === "male"
											? t("landing-parts.doctor-profile.male")
											: t("landing-parts.doctor-profile.female")}
									</p>
								</Badge>
							</div>
							<div className="space-y-6 text-center lg:text-left">
								<div>
									<p className="text-foreground text-xs font-montserrat leading-3 mb-1">
										{t("landing-parts.doctor-profile.specialization")}
									</p>
									<p className="text-[#000D24] font-montserrat text-[16px] font-medium leading-4">
										{specializations.join(", ")}
									</p>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-1">
										{t("landing-parts.doctor-profile.experience")}
									</p>
									<p className="font-montserrat text-[16px] font-medium leading-[15px]">
										{experience}
									</p>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-2">
										{t("landing-parts.doctor-profile.consultation-language")}
									</p>
									<div className="flex gap-2 justify-center lg:justify-start">
										{LANGUAGES.map((lang) => {
											return (
												<img
													key={lang.value}
													src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
													alt={lang.label}
													className="w-8 h-8 rounded-full object-cover p-1 bg-[#EDEDED]"
												/>
											);
										})}
									</div>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-[17px] mb-1">
										{t("landing-parts.doctor-profile.consultation-price")}
									</p>
									<p className="text-primary text-[20px] font-bold font-montserrat leading-[20px]">
										{consultationPrice.duration}/ {consultationPrice.amount}{" "}
										{consultationPrice.currency}
									</p>
								</div>
							</div>

							<UserProfileActions
								onShare={onShare}
								onMessage={onMessage}
								onBookAppointment={onBookAppointment}
								doctorName={name}
								doctorImage={imageUrl}
								specializations={specializations}
								experience={experience}
							/>
						</div>
					</div>
					<div className="w-full">
						<div className="flex flex-col bg-white rounded-2xl p-6 w-full">
							<div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
								<h2 className="text-[20px] font-bold font-montserrat leading-[24px] text-center lg:text-left">
									{t("landing-parts.doctor-profile.appointment-times")}
								</h2>
								<span className="text-sm font-semibold text-[#000D2480] font-montserrat text-center lg:text-right mt-2 lg:mt-0">
									{t("landing-parts.doctor-profile.updated")} {lastUpdated}
								</span>
							</div>

							<div className="flex flex-col lg:flex-row gap-8">
								{/* Calendar placeholder */}
								<div className="hidden lg:block w-[280px] flex-shrink-0">
									{/* Calendar will be placed here */}
								</div>

								<div className="flex-1 w-full">
									<div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
										{timeSlots.map((slot) => {
											return (
												<Button
													key={slot.time}
													variant="outline"
													className={`text-[14px] sm:text-[16px] font-montserrat leading-[17px] h-11 rounded-full ${
														slot.isBooked
															? "!bg-[#FFD6E4] !text-white !border-[#FFD6E4] hover:!bg-[#FFD6E4] cursor-not-allowed"
															: "!bg-white !text-black !border-gray-300 hover:!bg-gray-50"
													}`}
													disabled={slot.isBooked}
												>
													{slot.time}
												</Button>
											);
										})}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
