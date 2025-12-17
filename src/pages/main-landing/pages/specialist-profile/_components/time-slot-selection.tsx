import { CalendarX } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { formatDateLocal } from "@/utils/date-format";
import AppointmentDialog from "./appointment-dialog";
import type { TimeSlot } from "./time-slot.types";

interface TimeSlotSelectionProps {
	selectedDate: Date | undefined;
	onSelectDate: (date: Date) => void;
	timeSlots: TimeSlot[];
	selectedTimeSlot: string | null;
	setSelectedTimeSlot: (timeSlot: string | null) => void;
	lastUpdatedDate?: string;
	doctorName?: string;
	doctorImage?: string;
	specializations?: string[];
	experience?: string;
	consultationPrice?: string;
	rating?: number;
}

export function TimeSlotSelection({
	selectedDate,
	onSelectDate,
	timeSlots,
	selectedTimeSlot,
	setSelectedTimeSlot,
	lastUpdatedDate,
	doctorName,
	doctorImage,
	specializations,
	experience,
	consultationPrice,
	rating,
}: TimeSlotSelectionProps) {
	const { t } = useTranslation();
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const [dialogTimeSlot, setDialogTimeSlot] = useState<string | null>(null);

	const handleTimeSlotClick = (time: string) => {
		setSelectedTimeSlot(time);
		setDialogTimeSlot(time);
		setIsDialogOpen(true);
	};



	return (
		<div className="w-full">
			<AppointmentDialog
				open={isDialogOpen}
				onOpenChange={setIsDialogOpen}
				doctorName={doctorName}
				doctorImage={doctorImage}
				specializations={specializations}
				experience={experience}
				consultationPrice={consultationPrice}
				rating={rating}
				selectedDate={selectedDate}
				selectedTimeSlot={dialogTimeSlot}
			>
				<div />
			</AppointmentDialog>
			<div className="flex flex-col bg-white rounded-2xl p-6 w-full">
				<div className="flex flex-col mb-6">
					<div className="flex flex-col md:flex-row md:items-center md:justify-between">
						<h2 className="text-base sm:text-lg md:text-lg font-bold font-montserrat leading-tight text-left">
							{t("landing-parts.doctor-profile.appointment-times")}
						</h2>
						{lastUpdatedDate && (
							<span className="text-sm font-semibold text-specialist-text-muted font-montserrat mt-2 md:mt-0">
								{t("landing-parts.doctor-profile.updated")}{" "}
								{formatDateLocal(lastUpdatedDate)}
							</span>
						)}
					</div>
				</div>

				<div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-8">
					<div className="flex justify-center md:justify-start flex-shrink-0">
						<Calendar
							mode="single"
							selected={selectedDate}
							disabled={{ before: new Date() }}
							onSelect={(date) => onSelectDate(date!)}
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
											onClick={() => handleTimeSlotClick(slot.time)}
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
	);
}
