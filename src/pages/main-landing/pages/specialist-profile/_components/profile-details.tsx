/* eslint-disable @typescript-eslint/no-explicit-any */

import { useQueryClient } from "@tanstack/react-query";
import { CalendarX, Mars, Venus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { mapGender } from "@/components/common/gender-mapper";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { LANGUAGES } from "@/constants/locale";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateLocal } from "@/utils/date-format";
import { useDoctorStore } from "../_store/doctor-store";
import UserProfileActions from "./user-profile-actions";

interface TimeSlot {
	time: string;
	isBooked: boolean;
}

const doctorsAPI = new DoctorsAPI();

const { useFetchDoctorAvailability } = doctorsAPI;

export default function UserProfile() {
	const queryClient = useQueryClient();
	const { t } = useTranslation();
	const { selectedDoctor } = useDoctorStore();
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

	const { id } = useParams<{ id: string }>() as { id: string };

	const { data: availabilityData } = useFetchDoctorAvailability({
		date:
			selectedDate?.toISOString().split("T")[0] ||
			new Date().toISOString().split("T")[0],
		doctorId: id,
	});

	const availabilityInfo = Array.isArray(availabilityData)
		? availabilityData[0]
		: null;
	const timeSlots: TimeSlot[] = (availabilityInfo?.availableTimeSlots || []).map(
		(timeSlot: string) => ({
			time: timeSlot,
			isBooked: (availabilityInfo?.bookedTimeSlots || []).includes(timeSlot),
		}),
	);

	if (!selectedDoctor) {
		return null;
	}

	const name = selectedDoctor.fullName;
	const imageUrl = selectedDoctor.profileImageUrl;
	const gender = mapGender(selectedDoctor.gender as any);
	const specializations = selectedDoctor.speciality;
	const experience = `${selectedDoctor.experience} ${t("common.yil")}`;
	const consultationPrice = {
		duration: "1 daq",
		amount: selectedDoctor.fee,
		currency: "UZS",
	};

	// Filter languages based on doctor's consultation languages
	const doctorLanguages = LANGUAGES.filter((lang) =>
		selectedDoctor.consultationLanguages?.some((docLang) =>
			lang.value.toLowerCase().startsWith(docLang.toLowerCase()),
		),
	);

	function onSelect(date: Date) {
		setSelectedDate(date);
		queryClient.invalidateQueries({
			queryKey: ["doctor-availability", id, date.toISOString().split("T")[0]],
		});
	}

	return (
		<div className="container pb-4 px-4 xl:px-6">
			<div className="mx-auto">
				<div className="flex flex-col xl:grid xl:grid-cols-[300px_1fr] gap-8">
					<div className="w-full flex flex-col items-start">
						<div className="bg-white rounded-2xl w-full max-w-300 p-6">
							<h1 className="text-lg sm:text-lg md:text-xl font-bold font-montserrat leading-tight mb-6 text-left">
								{name}
							</h1>
							<div className="mb-2 flex justify-start">
								<img
									width={160}
									height={160}
									src={imageUrl || "/placeholder-doctor.png"}
									alt={name}
									className="rounded-xl object-cover"
								/>
							</div>
							<div className="flex mb-8 gap-2 justify-start">
								<Badge className="flex items-center gap-2 w-40 bg-vibe-pure-pink text-primary hover:bg-vibe-pure-pink px-6 py-2 rounded-lg border-0 [&>svg]:size-6">
									{gender === "male" ? <Mars size={20} /> : <Venus size={20} />}
									<p className="font-semibold font-montserrat text-base">
										{gender === "male"
											? t("landing-parts.doctor-profile.male")
											: t("landing-parts.doctor-profile.female")}
									</p>
								</Badge>
							</div>
							<div className="space-y-6 text-left">
								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-1">
										{t("landing-parts.doctor-profile.specialization")}
									</p>
									<p className="text-specialist-text font-montserrat text-base font-medium leading-4">
										{specializations.join(", ")}
									</p>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-1">
										{t("landing-parts.doctor-profile.experience")}
									</p>
									<p className="font-montserrat text-base font-medium leading-[15px]">
										{experience}
									</p>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-4 mb-2">
										{t("landing-parts.doctor-profile.consultation-language")}
									</p>
									<div className="flex gap-2 justify-start">
										{doctorLanguages.length > 0 ? (
											doctorLanguages.map((lang) => (
												<img
													key={lang.value}
													src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
													alt={lang.label}
													className="w-8 h-8 rounded-full object-cover p-1 bg-specialist-gray-background"
												/>
											))
										) : (
											<span className="text-sm text-gray-400">No languages specified</span>
										)}
									</div>
								</div>

								<div>
									<p className="text-gray-500 text-sm font-montserrat leading-[17px] mb-1">
										{t("landing-parts.doctor-profile.consultation-price")}
									</p>
									<p className="text-primary text-lg font-bold font-montserrat leading-5">
										{consultationPrice.duration}/ {consultationPrice.amount}
										{consultationPrice.currency}
									</p>
								</div>
							</div>

							<UserProfileActions
								doctorName={name}
								doctorImage={imageUrl}
								specializations={specializations}
								experience={experience}
							/>
						</div>
					</div>

					<div className="w-full">
						<div className="flex flex-col bg-white rounded-2xl p-6 w-full">
							<div className="flex flex-col mb-6">
								<div className="flex flex-col md:flex-row md:items-center md:justify-between">
									<h2 className="text-base sm:text-lg md:text-lg font-bold font-montserrat leading-tight text-left">
										{t("landing-parts.doctor-profile.appointment-times")}
									</h2>
									<span className="text-sm font-semibold text-specialist-text-muted font-montserrat mt-2 md:mt-0">
										{t("landing-parts.doctor-profile.updated")}{" "}
										{formatDateLocal(selectedDoctor?.lastUpdatedDate)}
									</span>
								</div>
							</div>

							<div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-8">
								<div className="flex justify-center md:justify-start flex-shrink-0">
									<Calendar
										mode="single"
										selected={selectedDate}
										disabled={{ before: new Date() }}
										onSelect={(date) => onSelect(date!)}
										className="rounded-xl border border-gray-200 shadow-sm p-3"
									/>
								</div>

								<div className="flex-1 w-full">
									{timeSlots.length > 0 ? (
										<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
											{timeSlots.map((slot) => {
												const isSelected = selectedTimeSlot === slot.time;
												return (
													<Button
														key={slot.time}
														variant="outline"
														disabled={slot.isBooked}
														onClick={() => setSelectedTimeSlot(isSelected ? null : slot.time)}
														className={`font-montserrat font-medium text-sm sm:text-base leading-tight h-12 rounded-2xl transition-all duration-200 ${
															slot.isBooked
																? "!bg-red-50 !text-red-400 !border-red-200 cursor-not-allowed opacity-60"
																: isSelected
																	? "!bg-primary !text-white !border-primary hover:!bg-primary shadow-md scale-105"
																	: "!bg-white !text-gray-700 !border-gray-300 hover:!bg-gray-50 hover:border-primary hover:shadow-sm"
														}`}
													>
														{slot.time}
													</Button>
												);
											})}
										</div>
									) : (
										<EmptyPlaceholder className="h-[300px]">
											<EmptyPlaceholder.Icon icon={<CalendarX size={24} />} />
											<EmptyPlaceholder.Title>
												{t("landing-parts.doctor-profile.no-available-times")}
											</EmptyPlaceholder.Title>
										</EmptyPlaceholder>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
