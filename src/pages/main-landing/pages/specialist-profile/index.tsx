import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { doctorReviews, relatedSpecialists } from "@/mock-data";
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

const { useFetchDoctorInfo } = new DoctorsAPI();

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
			<DoctorReviews reviews={doctorReviews} />
			<RelatedSpecialists specialists={relatedSpecialists} />
		</div>
	);
};

export default SpecialistsAccountPage;
