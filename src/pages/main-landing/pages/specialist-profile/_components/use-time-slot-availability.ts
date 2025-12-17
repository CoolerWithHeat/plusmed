import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { DoctorsAPI } from "@/services/docstors";
import type { TimeSlot } from "./time-slot.types";

const doctorsAPI = new DoctorsAPI();
const { useFetchDoctorAvailability } = doctorsAPI;

interface UseTimeSlotAvailabilityProps {
	doctorId: string;
}

export function useTimeSlotAvailability({ doctorId }: UseTimeSlotAvailabilityProps) {
	const queryClient = useQueryClient();
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

	const { data: availabilityData } = useFetchDoctorAvailability({
		date:
			selectedDate?.toISOString().split("T")[0] ||
			new Date().toISOString().split("T")[0],
		doctorId: doctorId,
	});


	const availabilityInfo = Array.isArray(availabilityData) ? availabilityData[0] : null;
	const timeSlots: TimeSlot[] = (availabilityInfo?.availableTimeSlots || []).map(
		(timeSlot: string) => ({
			time: timeSlot,
			isBooked: (availabilityInfo?.bookedTimeSlots || []).includes(timeSlot),
		}),
	);

	function onSelectDate(date: Date) {
		setSelectedDate(date);
		queryClient.invalidateQueries({
			queryKey: ["doctor-availability", doctorId, date.toISOString().split("T")[0]],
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
