import { AxiosError } from "axios";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { FullScreenLoader } from "@/components/loader";
import DoctorAbout from "@/pages/main-landing/pages/specialist-profile/_components/doctor-about";
import { DoctorRating } from "@/pages/main-landing/pages/specialist-profile/_components/doctor-rating";
import UserProfile from "@/pages/main-landing/pages/specialist-profile/_components/profile-details";
import { useDoctorStore } from "@/pages/main-landing/pages/specialist-profile/_store/doctor-store";
import { DoctorsAPI } from "@/services/doctors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { Documents } from "./_components/documents";
import { DoctorFeedbacks } from "./_components/feedbacks";

const { useFetchDoctorInfo } = new DoctorsAPI();

const DoctorInformationPage = () => {
  const { t } = useTranslation();
  const { doctorId } = useParams<{ doctorId: string }>();
  const { setSelectedDoctor } = useDoctorStore();

  const {
    data: doctorData,
    isLoading,
    error,
  } = useFetchDoctorInfo({
    id: String(doctorId),
    date: formatDateDDMMYYYY(new Date()),
  });

  useEffect(() => {
    if (doctorData?.data) {
      setSelectedDoctor(doctorData.data);
    }
  }, [doctorData, setSelectedDoctor]);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!doctorData?.data) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-lg">{t("dashboard.myDocuments.doctorNotFound")}</p>
      </div>
    );
  }

  if (error instanceof AxiosError) {
    throw new Error(error.response?.data?.message || "An error occurred");
  }

  return (
    <PageWrapper className="relative space-y-4">
      <DynamicBreadcrumbs
        items={[
          {
            link: "/dashboard/doctors",
            title: t("navigationLinks.doctors"),
          },
          {
            link: location.pathname,
            title:
              doctorData?.data?.fullName ||
              t("dashboard.myDocuments.doctorNotFound"),
          },
        ]}
      />
      <div className="space-y-4 bg-background rounded-lg">
        <UserProfile doctorId={doctorId as string} className="p-6" />
        <Documents doctorId={doctorId as string} />
        <DoctorAbout className="px-4" />
        <DoctorRating className="px-4" canBringToDoctorFeedback={false} />
        <DoctorFeedbacks className="px-4" />
      </div>
    </PageWrapper>
  );
};

export default DoctorInformationPage;
