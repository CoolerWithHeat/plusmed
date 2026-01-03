import AccessibilityIcon from "@/components/icons/accessibility";
import BmiIcon from "@/components/icons/bmi";
import CardiogramIcon from "@/components/icons/cardiogram";
import RuleIcon from "@/components/icons/rule-icon";
import ScaleIcon from "@/components/icons/scale";
import { UserEnumMensurements } from "@/enums/user-info-meansurements";
import { useTranslation } from "react-i18next";

interface UserInfo {
	height: string; // cm
	weight: string; // kg
	heartRate: string;
	bloodPressure: string;
}

interface UserDialogramProps {
	userInfo: Partial<UserInfo>;
	variant?: "default" | "secondary";
}

const calculateBMI = (height?: string, weight?: string): number | null => {
	const heightNum = height ? parseFloat(height) : 0;
	const weightNum = weight ? parseFloat(weight) : 0;

	if (!height || !weight || heightNum <= 0 || weightNum <= 0) return null;

	const heightInMeters = heightNum / 100;
	return parseFloat((weightNum / (heightInMeters * heightInMeters)).toFixed(1));
};

const getBMICategory = (bmi: number): string => {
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

	const bmiValue = calculateBMI(userInfo?.height, userInfo?.weight);
	const bmiCategory = bmiValue ? getBMICategory(bmiValue) : null;

	const isSecondary = variant === "secondary";

	const iconBgClasses = isSecondary ? "bg-gray-800" : "bg-[#FDE7EB]";

	const textColorClasses = isSecondary ? "text-white" : "text-black";

	const labelColorClasses = isSecondary ? "text-gray-300" : "text-black";

	const bmiCategoryColorClasses = isSecondary
		? "text-gray-400"
		: "text-gray-500";

	return (
		<div className={`flex flex-row justify-between gap-6`}>
			{/* Height */}
			<div className="flex flex-col items-center">
				<div
					className={`h-14 w-14 ${iconBgClasses} rounded-full mb-1 flex items-center justify-center`}
				>
					<RuleIcon className={isSecondary ? "text-gray-300" : ""} />
				</div>
				<span className={`font-semibold text-base ${textColorClasses}`}>
					{formatValue(userInfo?.height, UserEnumMensurements.height)}
				</span>
				<p className={`text-xs ${labelColorClasses}`}>
					{t("dashboard.general.height")}
				</p>
			</div>

			{/* Weight */}
			<div className="flex flex-col items-center">
				<div
					className={`h-14 w-14 ${iconBgClasses} rounded-full mb-1 flex items-center justify-center`}
				>
					<ScaleIcon className={isSecondary ? "text-gray-300" : ""} />
				</div>
				<span className={`font-semibold text-base ${textColorClasses}`}>
					{formatValue(userInfo?.weight, UserEnumMensurements.weight)}
				</span>
				<p className={`text-xs ${labelColorClasses}`}>
					{t("dashboard.general.weight")}
				</p>
			</div>

			{/* BMI */}
			<div className="flex flex-col items-center">
				<div
					className={`h-14 w-14 ${iconBgClasses} rounded-full mb-1 flex items-center justify-center`}
				>
					<BmiIcon className="text-primary" />
				</div>
				<span className={`font-semibold text-base ${textColorClasses}`}>
					{bmiValue || "-"}
				</span>
				{bmiCategory && (
					<span className={`text-xs ${labelColorClasses}`}>
						{t(`dashboard.general.bmi.${bmiCategory}`)}
					</span>
				)}
			</div>

			{/* Heart Rate */}
			<div className="flex flex-col items-center">
				<div
					className={`h-14 w-14 ${iconBgClasses} rounded-full mb-1 flex items-center justify-center`}
				>
					<CardiogramIcon className={isSecondary ? "text-gray-300" : ""} />
				</div>
				<span className={`font-semibold text-base ${textColorClasses}`}>
					{userInfo?.heartRate || "-"}
				</span>
				<p className={`text-xs ${labelColorClasses}`}>
					{t("dashboard.general.heart")}
				</p>
			</div>

			{/* Blood Pressure */}
			<div className="flex flex-col items-center text-center">
				<div
					className={`h-14 w-14 ${iconBgClasses} rounded-full mb-1 flex items-center justify-center`}
				>
					<AccessibilityIcon className={isSecondary ? "text-gray-300" : ""} />
				</div>
				<span className={`font-semibold text-base ${textColorClasses}`}>
					{userInfo?.bloodPressure || "-"}
				</span>
				<p className={`text-xs ${labelColorClasses}`}>
					{t("dashboard.general.blood-pressure")}
				</p>
			</div>
		</div>
	);
}
