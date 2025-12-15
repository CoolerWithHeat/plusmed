import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import DoctorAbout from "./_components/doctor-about";
import { DoctorRating } from "./_components/doctor-rating";
import { DoctorReviews } from "./_components/doctor-reviews";
import UserProfile from "./_components/profile-details";
import { RelatedSpecialists } from "./_components/related-specialists";
import BreadcrumbDoctors from "./_components/specialist-breadcrumb";
import { useDoctorStore } from "./_store/doctor-store";
import { FullScreenLoader } from "@/components/loader";
import { AxiosError } from "axios";
import { initialPaginationParams } from "@/constants/pagination";

const { useFetchDoctorInfo, useFetchDoctorsByFilter } = new DoctorsAPI();

const SpecialistsAccountPage = () => {
	const { id } = useParams<{ id: string }>();
	const { setSelectedDoctor } = useDoctorStore();
	const today = new Date();

	const { data: doctorData, isLoading, error } = useFetchDoctorInfo({
		id: id || "",
		date: formatDateDDMMYYYY(today),
	});

	
	useEffect(() => {
		if (doctorData?.data) {
			setSelectedDoctor(doctorData.data);
		}
	}, [doctorData, setSelectedDoctor]);


	const { mutateAsync, data: relatedDoctorsData } = useFetchDoctorsByFilter();


	useEffect(() => {
		const speciality = doctorData?.data?.speciality;
		const specialityArray = Array.isArray(speciality) ? speciality : [speciality || ""];
		
		mutateAsync({
			name: "",
			pageSize: +initialPaginationParams.page,
			isOnline: null,
			sort: 1,
			date: formatDateDDMMYYYY(today),
			page: +initialPaginationParams.page,
			speciality: specialityArray,
		});
	}, [doctorData?.data?.speciality, mutateAsync]);


	if (isLoading) {
		return (
			<FullScreenLoader/>
		);
	}

	if (!doctorData?.data) {
		return (
			<div className="flex items-center justify-center h-96">
				<p className="text-lg">Doctor not found</p>
			</div>
		);
	}

	if (error instanceof AxiosError) {
		throw new Error(error.response?.data?.message || "An error occurred");
	}

	return (
		<div>
			<BreadcrumbDoctors />
			<UserProfile />
			<DoctorAbout />
			<DoctorRating />
			<DoctorReviews />
			<RelatedSpecialists 
				specialists={relatedDoctorsData?.doctorList?.filter(doc => doc.id !== doctorData.data.id) || []} 
			/>
		</div>
	);
};

export default SpecialistsAccountPage;
