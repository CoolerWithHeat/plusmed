import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useState } from "react";
import { DoctorAvailabilityService } from "@/services/_authenticated/doctor/availability";
import type { TimeSlot } from "./time-slot.types";

const doctorsAPI = new DoctorAvailabilityService();
const { useGetDoctorAvailability } = doctorsAPI;

interface UseTimeSlotAvailabilityProps {
	doctorId: string;
}

export function useTimeSlotAvailability({
	doctorId,
}: UseTimeSlotAvailabilityProps) {
	const queryClient = useQueryClient();
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

	const dateString = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";

	const { data: availabilityData } = useGetDoctorAvailability(
		doctorId,
		dateString,
	);

	const availabilityInfo = Array.isArray(availabilityData)
		? availabilityData[0]
		: null;

	const now = new Date();

	const todayAtMidnight = new Date(
		now.getFullYear(),
		now.getMonth(),
		now.getDate(),
	);
	const selectedDateAtMidnight = selectedDate
		? new Date(
				selectedDate.getFullYear(),
				selectedDate.getMonth(),
				selectedDate.getDate(),
			)
		: null;

	const isToday =
		selectedDateAtMidnight !== null &&
		todayAtMidnight.getTime() === selectedDateAtMidnight.getTime();

	const currentHour = now.getHours();
	const currentMinute = now.getMinutes();

	console.log(availabilityInfo?.availableTimeSlots, "availabilityInfo");

	const timeSlots: TimeSlot[] = (availabilityInfo?.availableTimeSlots || [])
		.filter((timeSlot: string) => {
			// Only filter past slots if the selected date is TODAY
			if (!isToday) {
				return true; // For any other date (past or future), show all slots from backend
			}

			// Parse the time slot (format: "HH:MM" or "HH:MM - HH:MM")
			const timeMatch = timeSlot.match(/^(\d{2}):(\d{2})/);
			if (!timeMatch) return true;

			const slotHour = parseInt(timeMatch[1], 10);
			const slotMinute = parseInt(timeMatch[2], 10);

			// For TODAY only: Exclude if slot time has passed
			if (slotHour < currentHour) return false;
			if (slotHour === currentHour && slotMinute <= currentMinute) return false;

			return true;
		})
		.map((timeSlot: string) => ({
			time: timeSlot,
			isBooked: (availabilityInfo?.bookedTimeSlots || []).includes(timeSlot),
		}));

	function onSelectDate(date: Date) {
		setSelectedDate(date);
		// Invalidate with the correct query key structure to trigger immediate refetch
		queryClient.invalidateQueries({
			queryKey: [
				"doctor-availability",
				{
					params: {
						doctorId: doctorId,
						date: date.toISOString().split("T")[0],
					},
				},
			],
		});
	}

	return {
		selectedDate,
		selectedTimeSlot,
		setSelectedTimeSlot,
		timeSlots,
		onSelectDate,
	};
}
