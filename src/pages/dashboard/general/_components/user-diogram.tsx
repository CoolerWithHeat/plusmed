import { UserEnumMensurements } from "@/enums/user-info-meansurements";
import { useTranslation } from "react-i18next";

interface UserInfo {
        height: number;
        weight: number;
        heartRate: number;
        bloodPressure: number;
}

interface UserDialogramProps {
    userInfo: Partial<UserInfo>
}

export default function UserDialogram({userInfo}:UserDialogramProps ) {
       const { t } = useTranslation();

  return (
     <div className="flex flex-row gap-4">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 bg-[#FFFFFF1A] rounded-full mb-1 flex items-center justify-center">
                <img src="/icons/ruler.svg" alt="" />
              </div>
              <span className="font-semibold text-base">{userInfo?.height || '-'} {UserEnumMensurements.height}</span>
              <p className="text-[#FFFFFFB2] text-xs">{t("dashboard.general.height")}</p>
            </div>
            <div className=" flex flex-col items-center">
              <div className="h-10 w-10 bg-[#FFFFFF1A] rounded-full mb-1 flex items-center justify-center">
                <img src="/icons/scale.svg" alt="" />
              </div>
              <span className="font-semibold text-base">{userInfo?.weight || '-'}</span>
              <p className="text-[#FFFFFFB2] text-xs">{t("dashboard.general.weight")}</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 bg-[#FFFFFF1A] rounded-full mb-1 flex items-center justify-center">
                <img src="/icons/cardiogram.svg" alt="" />
              </div>
              <span className="font-semibold text-base">{userInfo?.heartRate || '-'}</span>
              <p className="text-[#FFFFFFB2] text-xs">{t("dashboard.general.heart")}</p>
            </div>
            <div className=" flex flex-col items-center">
              <div className="h-10 w-10 bg-[#FFFFFF1A] rounded-full mb-1 flex items-center justify-center">
                <img src="/icons/accessibility.svg" alt="" />
              </div>
              <span className="font-semibold text-base">{userInfo?.bloodPressure || '-'}</span>
              <p className="text-[#FFFFFFB2] text-xs">{t("dashboard.general.blood-pressure")}</p>
            </div>
          </div>
  )
}
