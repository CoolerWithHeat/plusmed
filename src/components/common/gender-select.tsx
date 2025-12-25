import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

type Gender = "male" | "female";

interface GenderSelectProps {
	value?: Gender;
	onChange?: (value: Gender) => void;
	className?: string;
}

const GenderSelect: React.FC<GenderSelectProps> = ({
	value: propValue,
	onChange,
	className,
}) => {
	const { t } = useTranslation();
	const [value, setValue] = useState<Gender>(propValue || "male");

	useEffect(() => {
		if (propValue && propValue !== value) setValue(propValue);
	}, [propValue]);

	const handleSelect = (selectedGender: Gender) => {
		setValue(selectedGender);
		if (onChange) onChange(selectedGender);
	};

	return (
		<div className={cn("w-full max-w-xs mx-auto", className)}>
			<div className="relative bg-gray-100 dark:bg-gray-800 rounded-md p-1">
				<div
					aria-hidden
					className="absolute inset-y-0.5 left-0.5 rounded-md bg-background dark:bg-gray-700 shadow-sm transform transition-all duration-200 ease-in-out"
					style={{
						width: "calc(50% - 1px)",
						transform: `translateX(${value === "male" ? 0 : "100%"})`,
					}}
				/>

<<<<<<< HEAD
        <div className="relative z-20 flex items-center">
          <button
            type="button"
            role="tab"
            aria-selected={value === "male"}
            onClick={() => handleSelect("male")}
            className={`flex-1 py-1.5 flex items-center justify-center text-sm font-medium transition-colors duration-200 gap-1.5 rounded-l-md ${
              value === "male"
                ? "text-primary dark:text-primary"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            {t("auth.register_by_doctor.gender_male")}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={value === "female"}
            onClick={() => handleSelect("female")}
            className={`flex-1 py-1.5 flex items-center justify-center text-sm font-medium transition-colors duration-200 gap-1.5 rounded-r-md ${
              value === "female"
                ? "text-pink-600 dark:text-pink-400"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            {t("auth.register_by_doctor.gender_famely")}
          </button>
        </div>
      </div>
=======
				<div className="relative z-20 flex items-center">
					<button
						type="button"
						role="tab"
						aria-selected={value === "male"}
						onClick={() => handleSelect("male")}
						className={`flex-1 py-1.5 flex items-center justify-center text-sm font-medium transition-colors duration-200 gap-1.5 rounded-l-md ${
							value === "male"
								? "text-blue-600 dark:text-blue-400"
								: "text-gray-600 dark:text-gray-300"
						}`}
					>
						{t("landing-parts.doctor-profile.male")}
					</button>

					<button
						type="button"
						role="tab"
						aria-selected={value === "female"}
						onClick={() => handleSelect("female")}
						className={`flex-1 py-1.5 flex items-center justify-center text-sm font-medium transition-colors duration-200 gap-1.5 rounded-r-md ${
							value === "female"
								? "text-pink-600 dark:text-pink-400"
								: "text-gray-600 dark:text-gray-300"
						}`}
					>
						{t("landing-parts.doctor-profile.female")}
					</button>
				</div>
			</div>
>>>>>>> fb9b01d6029ceb6bedd6d4fcbfbdb9dad4d7963f

			<select
				value={value}
				onChange={(e) => handleSelect(e.target.value as Gender)}
				className="sr-only"
				aria-label={t("gender.selectLabel", "Выберите пол")}
			>
				<option value="male">{t("gender.male")}</option>
				<option value="female">{t("gender.female")}</option>
			</select>
		</div>
	);
};

export default GenderSelect;
