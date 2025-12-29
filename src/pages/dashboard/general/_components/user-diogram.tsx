import { useTranslation } from "react-i18next";
import { UserEnumMensurements } from "@/enums/user-info-meansurements";
import RuleIcon from "@/components/icons/rule-icon";
import ScaleIcon from "@/components/icons/scale";
import CardiogramIcon from "@/components/icons/cardiogram";
import AccessibilityIcon from "@/components/icons/accessibility";

interface UserInfo {
  height: number;
  weight: number;
  heartRate: number;
  bloodPressure: number;
}

interface UserDialogramProps {
  userInfo: Partial<UserInfo>;
}

export default function UserDialogram({ userInfo }: UserDialogramProps) {
  const { t } = useTranslation();
  return (
    <div className=" flex flex-row justify-between gap-6">
      <div className=" flex flex-col items-center">
        <div className="h-14 w-14 bg-[#FDE7EB] rounded-full mb-1 flex items-center justify-center">
          <RuleIcon />
        </div>
        <span className="font-semibold text-base">
          {userInfo?.height || "-"} {UserEnumMensurements.height}
        </span>
        <p className="text-black text-xs">{t("dashboard.general.height")}</p>
      </div>
      <div className=" flex flex-col items-center">
        <div className="h-14 w-14 bg-[#FDE7EB] rounded-full mb-1 flex items-center justify-center">
          <ScaleIcon />
        </div>
        <span className="font-semibold text-base">
          {userInfo?.weight || "-"}
        </span>
        <p className="text-black text-xs">{t("dashboard.general.weight")}</p>
      </div>
      <div className="flex flex-col items-center">
        <div className="h-14 w-14 bg-[#FDE7EB]  rounded-full mb-1 flex items-center justify-center">
          <CardiogramIcon />
        </div>
        <span className="font-semibold text-base">
          {userInfo?.heartRate || "-"}
        </span>
        <p className="text-black text-xs">{t("dashboard.general.heart")}</p>
      </div>
      <div className=" flex flex-col items-center text-center">
        <div className="h-14 w-14 bg-[#FDE7EB]  rounded-full mb-1 flex items-center justify-center">
          <AccessibilityIcon />
        </div>
        <span className="font-semibold text-base">
          {userInfo?.bloodPressure || "-"}
        </span>
        <p className="text-black text-xs ">
          {t("dashboard.general.blood-pressure")}
        </p>
      </div>
    </div>
  );
}
