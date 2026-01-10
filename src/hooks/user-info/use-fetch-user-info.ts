import { useEffect } from "react";
import { AuthCheck } from "../../services/auth/check";
import { TempRegisteredUserStorage } from "../../services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "../../stores/auth-store";

const { useGetDoctorProfile, useRegistrationPatient } = new AuthCheck();
const { saveUserInfo, getUserInfo } = new TempRegisteredUserStorage();

export function useFetchUserInfo() {
	const {
		auth: { user, setUser },
	} = useAuthStore();
	const loginInfo = getUserInfo();

	const isPatient = user?.role === "patient";


	const {
		data: patientProfile,
		isPending: patientLoading,
		mutateAsync: fetchPatientProfile,
	} = useRegistrationPatient();

	const isLoading = patientLoading;

	useEffect(() => {
		const fetchPatientInfo = async () => {
			if (isPatient && user?.fullName && user?.mobileNumber && !patientProfile) {
				try {
					await fetchPatientProfile({
						fullName: user.fullName,
						mobileNumber: user.mobileNumber,
					});
				} catch (error) {
					console.error("Patient profile fetch error:", error);
				}
			}
		};


		fetchPatientInfo();
	}, [isPatient, patientProfile, user]);

	useEffect(() => {
		if (patientProfile?.data?.id) {
			const updatedId = patientProfile.data.id;

			if (updatedId && updatedId !== user?.id) {
				const updatedUser = {
					...user,
					id: updatedId,
					fullName: patientProfile.data.fullName,
					gender: patientProfile.data.gender,
					profileImageUrl: patientProfile.data.profileImageUrl,
					mobileNumber: user?.mobileNumber || loginInfo?.mobileNumber,
				};

				setUser(updatedUser);

				saveUserInfo({
					...user,
					id: updatedId,
					fullName: patientProfile.data.fullName,
					gender: patientProfile.data.gender,
					profileImageUrl: patientProfile.data.profileImageUrl,
					mobileNumber: user?.mobileNumber || loginInfo?.mobileNumber,
					role: user?.role, 
					speciality: user?.speciality
				});
			}
		}
	}, [patientProfile, isPatient]);

	
	return {
		isLoading,
		patientProfile: isPatient ? patientProfile : null,
	};
}
