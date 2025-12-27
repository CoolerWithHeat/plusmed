import { CalendarX } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthModal } from "@/components/auth-require/auth-dialog";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useAuthStore } from "@/stores/auth-store";
import { formatDateLocal } from "@/utils/date-format";
import { useDialogStore } from "../_store/dialog-store";
import type { TimeSlot } from "./time-slot.types";

interface TimeSlotSelectionProps {
	selectedDate: Date | undefined;
	onSelectDate: (date: Date) => void;
	timeSlots: TimeSlot[];
	selectedTimeSlot: string | null;
	setSelectedTimeSlot: (timeSlot: string | null) => void;
	lastUpdatedDate?: string;
}

export function TimeSlotSelection({
	selectedDate,
	onSelectDate,
	timeSlots,
	selectedTimeSlot,
	setSelectedTimeSlot,
	lastUpdatedDate,
}: TimeSlotSelectionProps) {
	const { t } = useTranslation();
	const {
		openAppointmentDialog,
		setAppointmentDialogDate,
		setAppointmentDialogTimeSlot,
	} = useDialogStore();
	const {
		auth: { isAuthenticated },
	} = useAuthStore();
	const [showAuthModal, setShowAuthModal] = useState(false);

	const handleTimeSlotClick = (time: string) => {
		if (!isAuthenticated) {
			setShowAuthModal(true);
			return;
		}
		setSelectedTimeSlot(time);
		setAppointmentDialogTimeSlot(time);
		openAppointmentDialog(selectedDate, time);
	};

	return (
		<div className="w-full">
			<div className="flex flex-col bg-background rounded-2xl w-full h-fit p-4 px-6">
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

				<div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-8 items-start">
					<div className="flex justify-center md:justify-start flex-shrink-0 w-full md:w-auto">
						<Calendar
							mode="single"
							selected={selectedDate}
							disabled={{ before: new Date() }}
							onSelect={(date) => {
								if (date) {
									onSelectDate(date);
									setAppointmentDialogDate(date);
									setSelectedTimeSlot(null);
								}
							}}
							className="rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm p-3 w-full inline-block"
						/>
					</div>

					<div className="flex-1 w-full max-h-[580px] overflow-y-auto">
						{timeSlots.length > 0 ? (
							<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 ">
								{timeSlots.map((slot) => {
									const isSelected = selectedTimeSlot === slot.time;
									return (
										<Button
											key={slot.time}
											variant="outline"
											disabled={slot.isBooked}
											onClick={() => handleTimeSlotClick(slot.time)}
											className={`font-montserrat  font-medium text-sm sm:text-base leading-tight h-12 rounded-2xl transition-all duration-200 ${
												slot.isBooked
													? "!bg-red-50 !text-red-400 !border-red-300 cursor-not-allowed opacity-60"
													: isSelected
														? "!bg-primary !text-white !border-primary hover:!bg-primary shadow-md scale-105"
														: "!bg-background dark:!border-muted-foreground/50 !text-muted-foreground !border-gray-300 hover:!bg-gray-50/15 hover:border-primary hover:shadow-sm"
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
			<AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
		</div>
	);
}
