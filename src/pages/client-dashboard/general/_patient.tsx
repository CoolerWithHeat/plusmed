import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { TimeSlotSelection } from "@/pages/main-landing/pages/specialist-profile/_components/time-slot-selection";
import { useTimeSlotAvailability } from "@/pages/main-landing/pages/specialist-profile/_components/use-time-slot-availability";
import { AppointmentApi } from "@/services/appointment";
import { DoctorsAPI } from "@/services/doctors";
import type { Doctor } from "@/types/doctor";
import DoctorCarousel from "./_components/leader-doctors-section";
import { AuthCheck } from "@/services/auth/check";
import { useAuthStore } from "@/stores/auth-store";

const { useFetchFavouriteDoctors, useFetchLeaders, useGetMyDoctors } =
	new DoctorsAPI();
const { useGetPatientAppointment } = new AppointmentApi();
const { useRegistrationPatient } = new AuthCheck();

export const PatientGeneral = () => {
	// from in don't touch ---------------------------------------
	const { auth: { user, setUser } } = useAuthStore();
	const { t } = useTranslation();
	const navigate = useNavigate();

	const { mutateAsync, data: patientInfo } = useRegistrationPatient();

	useEffect(() => {
		if (patientInfo) {
			setUser({
				...user,
				id: patientInfo?.id,
			});
		}
	}, [patientInfo]);

	useEffect(() => {
		if (!user) return;
		mutateAsync({
			fullName: user?.fullName as string,
			mobileNumber: user?.mobileNumber as string,
		});
	}, []);

	// to here ---------------------------------------------

	const {
		data: favoriteDoctors,
		isLoading: isLoadingFavorites,
		isFetched: isFavoritesFetched,
	} = useFetchFavouriteDoctors();

	const { data: leaderDoctorsData, isLoading: isLoadingLeaders } = useFetchLeaders(10, 1, true);

	const hasFavoriteDoctors =
		isFavoritesFetched &&
		Array.isArray(favoriteDoctors) &&
		favoriteDoctors.length > 0;

	const leaderDoctors: Doctor[] =
		leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
			? leaderDoctorsData.object
			: [];

	const displayDoctors: Doctor[] = hasFavoriteDoctors
		? favoriteDoctors
		: leaderDoctors;
	const isDoctorsLoading = isLoadingFavorites || isLoadingLeaders;

	const { data: myDoctors } = useGetMyDoctors();

	const {
		selectedDate,
		selectedTimeSlot,
		setSelectedTimeSlot,
		timeSlots,
		onSelectDate,
	} = useTimeSlotAvailability({ doctorId: `${5559}` });

	const { data: _patientAppointments, mutateAsync: patientAppointmentsMutation } = useGetPatientAppointment();

	useEffect(() => {
		patientAppointmentsMutation({ page: "1", size: "10" });
	}, []);

	return (
		<>
			<div className="space-y-4">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("navigationLinks.appointment")}
				</h2>
				<TimeSlotSelection
					selectedDate={selectedDate}
					onSelectDate={onSelectDate}
					timeSlots={timeSlots}
					selectedTimeSlot={selectedTimeSlot}
					setSelectedTimeSlot={setSelectedTimeSlot}
				/>
			</div>

			{myDoctors?.data?.length > 0 && (
				<div className="space-y-4">
					<h2 className="text-xl font-semibold font-montserrat">
						{t("dashboard.general.doctors")}
					</h2>
					<DoctorCarousel
						doctors={myDoctors?.data}
						isLoading={isDoctorsLoading}
						onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
					/>
				</div>
			)}

			<div className="space-y-4">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("dashboard.general.leader_doctors")}
				</h2>
				<DoctorCarousel
					doctors={displayDoctors}
					isLoading={isDoctorsLoading}
					onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)}
				/>
			</div>
		</>
	);
};
