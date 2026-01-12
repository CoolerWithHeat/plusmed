import AccessibilityIcon from "@/components/icons/accessibility";
import CardiogramIcon from "@/components/icons/cardiogram";
import RuleIcon from "@/components/icons/rule-icon";
import ScaleIcon from "@/components/icons/scale";
import { UserEnumMensurements } from "@/enums/drug-meansurements";
import { useTranslation } from "react-i18next";

interface UserInfo {
  height: string; // cm
  weight: string; // kg
  heartRate: string;
  bloodPressure: string;
}

interface UserDialogramProps {
  userInfo: Partial<UserInfo>;
  variant?: "default" | "secondary" | "compact";
}

export const calculateBMI = (
  height?: string,
  weight?: string,
): number | null => {
  const heightNum = height ? parseFloat(height) : 0;
  const weightNum = weight ? parseFloat(weight) : 0;

  if (!height || !weight || heightNum <= 0 || weightNum <= 0) return null;

  const heightInMeters = heightNum / 100;
  return parseFloat((weightNum / (heightInMeters * heightInMeters)).toFixed(1));
};

export const getBMICategory = (bmi: number): string => {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obese";
};

// Helper function to format value display
const formatValue = (value?: string, unit?: string): string => {
  if (!value) return "-";
  return `${value}${unit ? ` ${unit}` : ""}`;
};

export default function UserDialogram({
  userInfo,
  variant = "default",
}: UserDialogramProps) {
  const { t } = useTranslation();

  const isSecondary = variant === "secondary";
  const isCompact = variant === "compact";

  const iconBgClasses = isCompact
    ? "bg-[#000D2410]"
    : isSecondary
      ? "bg-gray-800"
      : "bg-[#FDE7EB]";

  const textColorClasses = isSecondary ? "text-white" : "text-black";

  const labelColorClasses = isSecondary ? "text-gray-300" : "text-black";

  const iconShapeClasses = isCompact ? "rounded-full" : "rounded-full";

  const iconTextColorClasses = isCompact ? "text-[#000D24]" : "text-primary";

  return (
    <div className="flex flex-wrap justify-center gap-3 md:gap-4 lg:gap-6">
      {/* Height */}
      <div className="flex flex-col items-center min-w-[70px] md:min-w-[80px]">
        <div
          className={`h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 ${iconBgClasses} ${iconShapeClasses} mb-1 flex items-center justify-center`}
        >
          <RuleIcon
            className={`${iconTextColorClasses} w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6`}
          />
        </div>
        <span
          className={`font-semibold text-sm md:text-base ${textColorClasses}`}
        >
          {formatValue(userInfo?.height, UserEnumMensurements.height)}
        </span>
        <p className={`text-xs ${labelColorClasses}`}>
          {t("dashboard.general.height")}
        </p>
      </div>

      {/* Weight */}
      <div className="flex flex-col items-center min-w-[70px] md:min-w-[80px]">
        <div
          className={`h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 ${iconBgClasses} ${iconShapeClasses} mb-1 flex items-center justify-center`}
        >
          <ScaleIcon
            className={`${iconTextColorClasses} w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6`}
          />
        </div>
        <span
          className={`font-semibold text-sm md:text-base ${textColorClasses}`}
        >
          {formatValue(userInfo?.weight, UserEnumMensurements.weight)}
        </span>
        <p className={`text-xs ${labelColorClasses}`}>
          {t("dashboard.general.weight")}
        </p>
      </div>

      {/* BMI - only show when not compact */}
      {/* <div className="flex flex-col items-center min-w-[70px] md:min-w-[80px]">
				<div
					className={`h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 ${iconBgClasses} ${iconShapeClasses} mb-1 flex items-center justify-center`}
				>
					<BmiIcon
						className={`${iconTextColorClasses} w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6`}
					/>
				</div>
				<span className={`font-semibold text-sm md:text-base ${textColorClasses}`}>
					{bmiValue || "-"}
				</span>
				{bmiCategory && (
					<span className={`text-xs ${labelColorClasses} text-center`}>
						{t(`dashboard.general.bmi.${bmiCategory}`)}
					</span>
				)}
			</div> */}

      {/* Heart Rate */}
      <div className="flex flex-col items-center min-w-[70px] md:min-w-[80px]">
        <div
          className={`h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 ${iconBgClasses} ${iconShapeClasses} mb-1 flex items-center justify-center`}
        >
          <CardiogramIcon
            className={`${iconTextColorClasses} w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6`}
          />
        </div>
        <span
          className={`font-semibold text-sm md:text-base ${textColorClasses}`}
        >
          {userInfo?.heartRate || "-"}
        </span>
        <p className={`text-xs ${labelColorClasses}`}>
          {t("dashboard.general.heart")}
        </p>
      </div>

      {/* Blood Pressure */}
      <div className="flex flex-col items-center min-w-[70px] md:min-w-[80px]">
        <div
          className={`h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 ${iconBgClasses} ${iconShapeClasses} mb-1 flex items-center justify-center`}
        >
          <AccessibilityIcon
            className={`${iconTextColorClasses} w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6`}
          />
        </div>
        <span
          className={`font-semibold text-sm md:text-base ${textColorClasses}`}
        >
          {userInfo?.bloodPressure || "-"}
        </span>
        <p className={`text-xs ${labelColorClasses}`}>
          {t("dashboard.general.blood-pressure")}
        </p>
      </div>
    </div>
  );
}
