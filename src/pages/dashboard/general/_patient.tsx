import { useTranslation } from "react-i18next"
import DoctorCarousel from "./_components/doctor-carousel"
import { DoctorsAPI } from "@/services/docstors";
import type { Doctor } from "@/types/doctor";
import { useNavigate } from "react-router-dom";

const { useFetchFavouriteDoctors, useFetchLeaders, useGetMyDoctors } = new DoctorsAPI();

export const PatientGeneral = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const {
        data: favoriteDoctors,
        isLoading: isLoadingFavorites,
        isFetched: isFavoritesFetched,
    } = useFetchFavouriteDoctors();

    const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
        useFetchLeaders(10, 1, true);

    const hasFavoriteDoctors = isFavoritesFetched && Array.isArray(favoriteDoctors) && favoriteDoctors.length > 0;

    const leaderDoctors: Doctor[] = leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
        ? leaderDoctorsData.object
        : [];

    const displayDoctors: Doctor[] = hasFavoriteDoctors ? favoriteDoctors : leaderDoctors;
    const isDoctorsLoading = isLoadingFavorites || isLoadingLeaders;

    const { data: myDoctors } = useGetMyDoctors()

    return (
        <>
            <div className="space-y-8">
                <h2 className="text-xl font-semibold font-montserrat">
                    {t("navigationLinks.appointment")}
                </h2>
                <DoctorCarousel doctors={displayDoctors} isLoading={isDoctorsLoading} onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)} />
            </div>

            {
                myDoctors?.data?.length > 0 && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold font-montserrat">
                            {t("dashboard.general.doctors")}
                        </h2>
                        <DoctorCarousel doctors={myDoctors?.data} isLoading={isDoctorsLoading} onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)} />
                    </div>
                )
            }

            <div className="space-y-4">
                <h2 className="text-xl font-semibold font-montserrat">
                    {t("dashboard.general.leader_doctors")}
                </h2>
                <DoctorCarousel doctors={displayDoctors} isLoading={isDoctorsLoading} onClick={(id: number) => navigate(`/dashboard/doctors/${id}`)} />
            </div>
        </>
    )
}