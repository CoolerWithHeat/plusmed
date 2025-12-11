import doctorImage from "@/assets/specialist-image.svg";
import { bookedSlots, timeSlots } from "@/mock-data";
import UserProfile from "./_components/profile-details";
import DoctorAbout from "./_components/doctor-about";
import DoctorRating from "./_components/doctor-rating";
import SpecialistBreadcrumb from "./_components/specialist-breadcrumb";

const SpecialistsAccountPage = () => {
	const mockTimeSlots = timeSlots.map((time) => ({
		time,
		isBooked: bookedSlots.includes(time),
	}));

	return (
		<div>
			<SpecialistBreadcrumb />
			<UserProfile
				name="Dr. Azamat Kadir"
				imageUrl={doctorImage}
				gender="male"
				specializations={["Urolog", "O'pka kasalliklari"]}
				experience="4 yil"
				consultationPrice={{
					duration: "5 daq",
					amount: 4500,
					currency: "UZS",
				}}
				timeSlots={mockTimeSlots}
				lastUpdated="12.03.2025"
			/>
			<DoctorAbout />
			<DoctorRating />
		</div>
	);
};

export default SpecialistsAccountPage;
