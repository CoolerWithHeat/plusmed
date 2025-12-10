import {
	CalendarDays,
	Mars,
	MessageCircleMore,
	Phone,
	Share2,
	Venus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LANGUAGES } from "@/constants/locale";
import { defaultDoctorProfile } from "@/mock-data";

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
	onCall?: () => void;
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
	onCall,
	onBookAppointment,
}: DoctorProfileProps) {
	return (
		<div className="container min-h-screen pb-16">
			<div className="mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
					<div>
						<div className="bg-background rounded-2xl">
							<h1 className="text-[24px] font-bold font-montserrat leading-[29px] mb-6">
								{name}
							</h1>
							<div className="mb-[10px]">
								<img
									width={160}
									height={160}
									src={imageUrl || "/placeholder-doctor.png"}
									alt={name}
									className="rounded-xl object-cover"
								/>
							</div>
							<div className="flex mb-8 gap-2">
								<Badge className="flex items-center gap-2 w-40 bg-vibe-pure-pink text-primary hover:bg-vibe-pure-pink px-6 py-2 rounded-lg border-0">
									{gender === "male" ? <Mars size={24} /> : <Venus size={24} />}
									<p className="font-semibold font-montserrat text-base">
										{gender === "male" ? "Erkak" : "Ayol"}
									</p>
								</Badge>
							</div>
							<div className="space-y-6">
								<div>
									<p className="text-foreground text-xs font-montserrat leading-3 mb-1">
										Yo'nalishi:
									</p>
									<p className="text-[#000D24] font-montserrat text-[16px] font-medium leading-4">
										{specializations.join(", ")}
									</p>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-1">
										Tajriba:
									</p>
									<p className="font-montserrat text-[16px] font-medium leading-[15px]">
										{experience}
									</p>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-2">
										Qabul tili
									</p>
									<div className="flex gap-2">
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
										Konsultatsiya narxi
									</p>
									<p className="text-primary text-[20px] font-bold font-montserrat leading-[20px]">
										{consultationPrice.duration}/ {consultationPrice.amount}{" "}
										{consultationPrice.currency}
									</p>
								</div>
							</div>

							<div className="grid grid-cols-4 gap-2 mt-10">
								<Button
									size="icon"
									className="bg-primary hover:bg-primary/90 rounded-xl h-12 w-14"
									onClick={onShare}
								>
									<Share2 className="w-6 h-6" />
								</Button>
								<Button
									size="icon"
									className="bg-primary hover:bg-primary/90 rounded-xl h-12 w-14"
									onClick={onMessage}
								>
									<MessageCircleMore className="w-6 h-6" />
								</Button>
								<Button
									size="icon"
									className="bg-primary hover:bg-primary/90 rounded-xl h-12 w-14"
									onClick={onCall}
								>
									<Phone className="w-6 h-6" />
								</Button>
								<Button
									size="icon"
									className="bg-vibe-pure-pink hover:bg-vibe-pure-pink text-primary rounded-xl h-12 w-14"
									onClick={onBookAppointment}
								>
									<CalendarDays className="w-9 h-9" />
								</Button>
							</div>
						</div>
					</div>

					<div>
						<div className="bg-white rounded-2xl">
							<h2 className="text-[20px] font-bold font-montserrat leading-[24px] mb-8">
								Qabul vaqtlari
							</h2>

							<div className="flex gap-8">
								<div className="w-[220px] flex-shrink-0" />

								<div className="flex-1">
									<div className="flex items-center justify-end mb-4">
										<span className="text-sm font-semibold text-foreground font-text-xs4px]">
											Yangilangan: {lastUpdated}
										</span>
									</div>

									<div className="grid grid-cols-5 gap-2">
										{timeSlots.map((slot) => {
											return (
												<Button
													key={slot.time}
													variant="outline"
													className={`text-[16px] font-montserrat leading-[17px] h-11 rounded-full ${
														slot.isBooked
															? "bg-pink-200 text-pink-600 border-pink-200 hover:bg-pink-200 cursor-not-allowed"
															: "border-gray-300 hover:bg-gray-50"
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
