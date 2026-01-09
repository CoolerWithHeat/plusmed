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

	const isDoctor = user?.role === "doctor";
	const isPatient = user?.role === "patient";

	const {
		data: doctorProfile,
		isLoading: doctorLoading,
		refetch: refetchDoctorProfile,
	} = useGetDoctorProfile();

	const {
		data: patientProfile,
		isPending: patientLoading,
		mutateAsync: fetchPatientProfile,
	} = useRegistrationPatient();

	const isLoading = doctorLoading || patientLoading;

	useEffect(() => {
		const fetchDoctorInfo = async () => {
			if (isDoctor && !doctorProfile) {
				try {
					const { data } = await refetchDoctorProfile();

					const updatedUser = {
						...user,
						id: user?.id,
						balance: data?.data?.balance ?? 0,
						isOnline: data?.data?.isOnline ?? false,
						sharedUserCount: data?.data?.sharedUserCount ?? 0,
						sharedUserTransactionCount: data?.data?.sharedUserTransactionCount ?? 0,
						fullName: data?.data?.fullName,
					};

					setUser(updatedUser);

					saveUserInfo({
						id: user?.id,
						mobileNumber: loginInfo?.mobileNumber,
						balance: data?.data?.balance ?? 0,
						isOnline: data?.data?.isOnline ?? false,
						sharedUserCount: data?.data?.sharedUserCount ?? 0,
						sharedUserTransactionCount: data?.data?.sharedUserTransactionCount ?? 0,
						fullName: data?.data?.fullName,
					});
				} catch (error) {
					console.error("Doctor profile fetch error:", error);
				}
			}
		};

		fetchDoctorInfo();
	}, [isDoctor, doctorProfile]);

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
				});
			}
		}
	}, [patientProfile]);

	useEffect(() => {
		if (isDoctor && doctorProfile?.data) {
			const updatedUser = {
				...user,
				id: user?.id,
				balance: doctorProfile.data?.balance ?? 0,
				isOnline: doctorProfile.data?.isOnline ?? false,
				sharedUserCount: doctorProfile.data?.sharedUserCount ?? 0,
				sharedUserTransactionCount:
					doctorProfile.data?.sharedUserTransactionCount ?? 0,
				fullName: doctorProfile.data?.fullName,
			};

			setUser(updatedUser);

			saveUserInfo({
				id: user?.id,
				mobileNumber: loginInfo?.mobileNumber,
				balance: doctorProfile.data?.balance ?? 0,
				isOnline: doctorProfile.data?.isOnline ?? false,
				sharedUserCount: doctorProfile.data?.sharedUserCount ?? 0,
				sharedUserTransactionCount:
					doctorProfile.data?.sharedUserTransactionCount ?? 0,
				fullName: doctorProfile.data?.fullName,
			});
		}
	}, [isDoctor, doctorProfile]);
	return {
		isLoading,
		doctorProfile: isDoctor ? doctorProfile : null,
		patientProfile: isPatient ? patientProfile : null,
	};
}
