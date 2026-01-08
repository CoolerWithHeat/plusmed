import { AxiosError } from "axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { FullScreenLoader } from "@/components/loader";
import { initialPaginationParams } from "@/constants/pagination";
import { AuthModalProvider } from "@/providers/auth/auth-modal-provider";
import { DoctorsAPI } from "@/services/doctors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import DoctorAbout from "./_components/doctor-about";
import { DoctorRating } from "./_components/doctor-rating";
import { DoctorReviews } from "./_components/doctor-reviews";
import UserProfile from "./_components/profile-details";
import { RelatedSpecialists } from "./_components/related-specialists";
import BreadcrumbDoctors from "./_components/specialist-breadcrumb";
import { useDoctorStore } from "./_store/doctor-store";

const { useFetchDoctorInfo, useFetchDoctorsByFilter } = new DoctorsAPI();

const SpecialistsAccountPage = () => {
	const { id } = useParams<{ id: string }>() as { id: string };
	const { setSelectedDoctor } = useDoctorStore();

	const {
		data: doctorData,
		isLoading,
		error,
	} = useFetchDoctorInfo({
		id: id || "",
		date: formatDateDDMMYYYY(new Date()),
	});

	useEffect(() => {
		if (doctorData?.data) {
			setSelectedDoctor(doctorData.data);
		}
	}, [doctorData, setSelectedDoctor]);

	const {
		mutateAsync,
		data: relatedDoctorsData,
		isPending: isLoadingRelated,
	} = useFetchDoctorsByFilter();

	useEffect(() => {
		const specialtyCodes = doctorData?.data?.specialityCodes;

		if (!specialtyCodes?.length) return;

		mutateAsync({
			pageSize: +initialPaginationParams.pageSize,
			date: formatDateDDMMYYYY(new Date()),
			page: +initialPaginationParams.page,
			speciality: [specialtyCodes[0]],
		});
	}, [doctorData?.data?.specialityCodes, mutateAsync]);

	if (isLoading) {
		return <FullScreenLoader />;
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
		<AuthModalProvider>
			<PageWrapper className="my-3">
				<div className="container mx-auto space-y-4 pt-6">
					<BreadcrumbDoctors />
					<UserProfile doctorId={id as string} />
					<DoctorAbout />
					<DoctorRating canBringToDoctorFeedback={true} />
					<DoctorReviews />
				</div>
				<div className="px-10">
					<RelatedSpecialists
						specialists={relatedDoctorsData?.doctorList || []}
						isLoading={isLoadingRelated}
						specialtyName={doctorData?.data?.speciality?.[0]}
					/>
				</div>
			</PageWrapper>
		</AuthModalProvider>
	);
};

export default SpecialistsAccountPage;
