import PageWrapper from "@/components/common/page-wrapper";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Carousels from "@/pages/main-landing/_components/carousels";
import { SpecialitiesAPI } from "@/services/specialities";
import { useAuthStore } from "@/stores/auth-store";
import type { ISpecialities } from "@/types/specialities";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../../lib/helpers/price-formatter";
import GeneralStats from "./_components/general-stats";
import UserDialogram from "./_components/user-diogram";
import { DoctorGeneral } from "./_doctor";
import { PatientGeneral } from "./_patient";
import { AuthCheck } from "../../../services/auth/check";
import { useEffect } from "react";

const { useGetAllSpecialities } = new SpecialitiesAPI();
const { useRegistrationPatient } = new AuthCheck();

export default function GeneralDashboardStats() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { user, setUser } = useAuthStore().auth;
  const { mutateAsync, data } = useRegistrationPatient();

  const { data: specialties, isLoading } = useGetAllSpecialities();

  useEffect(() => {
    if (data) {
      setUser({
        ...user,
        id: data?.id,
      });
    }
  }, [data]);

  useEffect(() => {
    if (!user) return;
    mutateAsync({
      fullName: user?.fullName as string,
      mobileNumber: user?.mobileNumber as string,
    });
  }, []);

  console.log(data);

  return (
    <PageWrapper className="space-y-6 dark:bg-background dark:p-3 rounded-lg">
      <div className="w-full h-96  lg:h-52 xl:h-40 rounded-2xl bg-[hsl(219,52%,10%)] relative">
        <div className="absolute inset-0 flex justify-between items-start">
          <div className="w-64 h-6 rounded-half bg-gradient-to-b from-white/20 to-white blur-2xl"></div>
          <div className="w-full h-6 rounded-half bg-gradient-to-b from-white to-white/50 blur-2xl"></div>
          <div className="relative rounded-half">
            <div className=" rounded-half absolute -inset-6 bg-gradient-to-b from-white/80 to-white/60  blur-3xl w-[70px] h-[190px] -rotate-45"></div>
            <img
              src={"/images/stat-vector.svg"}
              alt=""
              className="relative w-20 h-40"
            />
          </div>
        </div>

        <div className="relative z-10 text-white flex flex-col lg:flex-row justify-between items-start lg:items-center  px-10 py-7  space-y-6 lg:space-y-0 ">
          <div className="flex gap-3">
            <Avatar className="relative w-20 h-20 overflow-visible">
              <AvatarImage
                className={cn(
                  "rounded-full",
                  user?.isOnline ? "border-4 border-green-500" : "",
                )}
                src={user?.profileImageUrl || "https://github.com/shadcn.png"}
                alt="@shadcn"
              />
              <AvatarFallback>CN</AvatarFallback>
              {user?.role !== "patient" && user?.isOnline && (
                <Badge className="absolute bottom-0 right-2 w-[17.5px] h-[17.5px] rounded-full flex items-center justify-center font-montserrat bg-green-500" />
              )}
            </Avatar>
            <GeneralStats />
          </div>

          {user?.vitals ? (
            <UserDialogram
              userInfo={{
                bloodPressure: user?.vitals?.bloodPressure as string,
                heartRate: user?.vitals?.heartRate as string,
                height: user?.vitals?.height as string,
                weight: user?.vitals?.weight as string,
              }}
              variant="secondary"
            />
          ) : null}

          {user?.balance && (
            <div className="flex flex-col lg:text-end justify-start lg:justify-end gap-2">
              <p className="text-sm text-[#FFFFFFB2]">
                {t("dashboard.general.balans")}
              </p>
              <span className="text-3xl">
                {formatPrice(user?.balance as number)}
              </span>
              <button
                type="button"
                className="w-100 rounded-sm bg-background h-8 text-foreground text-sm font-semibold"
                onClick={() => navigate("/dashboard/credit-cards")}
              >
                {t("dashboard.general.recharge")}
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold font-montserrat">
          {t("dashboard.general.quick")}
        </h2>
        <Carousels
          specialists={specialties?.data as Array<ISpecialities>}
          isLoading={isLoading}
          navPosition="top-right"
          onClick={(specialtyCode) => {
            navigate(`/dashboard/doctors?profession=${specialtyCode}`);
          }}
        />
      </div>
      {user?.role === "patient" && <PatientGeneral />}
      {user?.role === "doctor" && <DoctorGeneral />}
    </PageWrapper>
  );
}
