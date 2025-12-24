import { AxiosError } from "axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { FullScreenLoader } from "@/components/loader";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import PageWrapper from "@/components/common/page-wrapper";
import { useDoctorStore } from "@/pages/main-landing/pages/specialist-profile/_store/doctor-store";
import UserProfile from "@/pages/main-landing/pages/specialist-profile/_components/profile-details";
import DoctorAbout from "@/pages/main-landing/pages/specialist-profile/_components/doctor-about";
import { DoctorRating } from "@/pages/main-landing/pages/specialist-profile/_components/doctor-rating";
import { DoctorFeedbacks } from "./_components/feedbacks";
// import { DocumentsApi } from "@/services/documents";

const { useFetchDoctorInfo } = new DoctorsAPI();
// const { useFetchAllDocumentsByDoctor } = new DocumentsApi()

const DoctorInformationPage = () => {
    const { id } = useParams<{ id: string }>();
    const { setSelectedDoctor } = useDoctorStore();

    const {
        data: doctorData,
        isLoading,
        error,
    } = useFetchDoctorInfo({
        id: id || "5646417",
        date: formatDateDDMMYYYY(new Date()),
    });

    useEffect(() => {
        if (doctorData?.data) {
            setSelectedDoctor(doctorData.data);
        }
    }, [doctorData, setSelectedDoctor]);

    // const { mutateAsync } = useFetchAllDocumentsByDoctor();

    // useEffect(() => {
    //     mutateAsync({patientId: Number(id)})
    // }, [id])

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
        <PageWrapper className="space-y-4 bg-background rounded-lg">
            <UserProfile doctorId={id as string} className="p-6"/>
            <DoctorAbout className="px-4"/>
            <DoctorRating className="px-4" canBringToDoctorFeedback={false}/>
            {/* <DoctorReviews /> */}
            <DoctorFeedbacks className="px-4"/>
        </PageWrapper>
    );
};

export default DoctorInformationPage;
