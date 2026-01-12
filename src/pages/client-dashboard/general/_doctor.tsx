import { format } from "date-fns";
import { CalendarClock, CalendarX } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DoctorAvailabilityService } from "@/services/_authenticated/doctor/availability";
import { AuthCheck } from "@/services/auth/check";
import { DoctorsAPI } from "@/services/doctors";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";
import LeaderDoctorsSection from "./_components/leader-doctors-section";
import { AuthService } from "@/services/auth/log-in";

const { useFetchLeaders } = new DoctorsAPI();
const availabilityService = new DoctorAvailabilityService();
const { useGetDoctorProfile,  } = new AuthCheck();
const { getLoggedInUser } = new AuthService();



export const DoctorGeneral = () => {
	const {
		auth: { user, setUser },
	} = useAuthStore();
	const loggedUser = getLoggedInUser();

	const { t } = useTranslation();
	const navigate = useNavigate();
	const isDoctor = user?.role === "doctor";

	const { data: doctorInfo } = useGetDoctorProfile(isDoctor);

	useEffect(() => {
		if (doctorInfo) {
			setUser({
				...user,
				id: doctorInfo.data.id || loggedUser?.id,
			});
		}
	}, [doctorInfo]);
	

	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

	const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
		useFetchLeaders(10, 1, true);

	const leaderDoctors: Doctor[] = Array.isArray(leaderDoctorsData?.object)
		? leaderDoctorsData.object
		: [];

	const dateString = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";

	const { data: availabilityData = [] } =
		availabilityService.useGetDoctorAvailability(String(user?.id), dateString);

	const availableSlots = availabilityData[0]?.availableTimeSlots ?? [];

	return (
		<div className="space-y-8">
			{/* Header */}
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("navigationLinks.appointment")}
				</h2>

				<Button
					onClick={() => navigate("/dashboard/general/time-slot-management")}
					className="!bg-primary hover:!bg-primary gap-2"
				>
					<CalendarClock className="w-4 h-4" />
					{t("time-slot-management.title")}
				</Button>
			</div>

			{/* Calendar + Slots */}
			<div className="bg-background rounded-2xl p-4">
				<div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-8">
					{/* Calendar */}
					<Calendar
						mode="single"
						selected={selectedDate}
						onSelect={setSelectedDate}
						disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
						className="rounded-xl border shadow-sm p-3"
					/>

					{/* Slots */}
					<div className="flex-1 max-h-[300px] overflow-y-auto">
						{availableSlots.length > 0 ? (
							<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 px-2">
								{availableSlots.map((slot) => (
									<Button
										key={slot}
										variant="outline"
										className="h-12 rounded-xl font-montserrat text-sm sm:text-base"
									>
										{slot}
									</Button>
								))}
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

			{/* Leader Doctors */}
			<div className="space-y-4">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("dashboard.general.leader_doctors")}
				</h2>

				<LeaderDoctorsSection
					doctors={leaderDoctors}
					isLoading={isLoadingLeaders}
					onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
				/>
			</div>
		</div>
	);
};
