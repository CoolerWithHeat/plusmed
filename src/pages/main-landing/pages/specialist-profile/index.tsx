import { useParams } from "react-router-dom";
import {
	bookedSlots,
	doctorReviews,
	relatedSpecialists,
	timeSlots,
} from "@/mock-data";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import DoctorAbout from "./_components/doctor-about";
import { DoctorRating } from "./_components/doctor-rating";
import { DoctorReviews } from "./_components/doctor-reviews";
import UserProfile from "./_components/profile-details";
import { RelatedSpecialists } from "./_components/related-specialists";
import BreadcrumbDoctors from "./_components/specialist-breadcrumb";

const { useFetchDoctorInfo } = new DoctorsAPI();

const SpecialistsAccountPage = () => {
	const { id } = useParams<{ id: string }>();
	const today = new Date();

	const { data: doctorData, isLoading } = useFetchDoctorInfo({
		id: id || "",
		date: formatDateDDMMYYYY(today),
	});

	const doctor = doctorData?.data;

	const mockTimeSlots = timeSlots.map((time) => ({
		time,
		isBooked: bookedSlots.includes(time),
	}));

	if (isLoading) {
		return (
			<div className="flex items-center justify-center h-96">
				<p className="text-lg">Loading...</p>
			</div>
		);
	}

	if (!doctor) {
		return (
			<div className="flex items-center justify-center h-96">
				<p className="text-lg">Doctor not found</p>
			</div>
		);
	}

	return (
		<div>
			<BreadcrumbDoctors />
			<UserProfile
				name={doctor.fullName}
				imageUrl={doctor.profileImageUrl || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"}
				gender={doctor.gender === "1" ? "male" : "female"}
				specializations={doctor.speciality}
				experience={`${doctor.experience} yil`}
				consultationPrice={{
					duration: "1 daq",
					amount: doctor.fee,
					currency: "UZS",
				}}
				timeSlots={mockTimeSlots}
				lastUpdated={new Date(doctor.lastAccessTime).toLocaleDateString()}
			/>
			<DoctorAbout />
			<DoctorRating />
			<DoctorReviews reviews={doctorReviews} />
			<RelatedSpecialists specialists={relatedSpecialists} />
		</div>
	);
};

export default SpecialistsAccountPage;
