import doctorImage from "@/assets/specialist-image.svg";
import {
	bookedSlots,
	timeSlots,
	doctorReviews,
	relatedSpecialists,
} from "@/mock-data";
import UserProfile from "./_components/profile-details";
import DoctorAbout from "./_components/doctor-about";
import SpecialistBreadcrumb from "./_components/specialist-breadcrumb";
import { DoctorRating } from "./_components/doctor-rating";
import { DoctorReviews } from "./_components/doctor-reviews";
import { RelatedSpecialists } from "./_components/related-specialists";

const SpecialistsAccountPage = () => {
	const mockTimeSlots = timeSlots.map((time) => ({
		time,
		isBooked: bookedSlots.includes(time),
	}));

	const handleShowMore = () => {
		// Navigate to specialists page or expand view
		console.log("Show more clicked");
	};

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
			<DoctorReviews reviews={doctorReviews} />
			<RelatedSpecialists
				specialists={relatedSpecialists}
				onShowMore={handleShowMore}
			/>
		</div>
	);
};

export default SpecialistsAccountPage;
