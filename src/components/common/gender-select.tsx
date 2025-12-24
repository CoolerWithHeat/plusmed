import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

type Gender = "male" | "female";

interface GenderSelectProps {
  value?: Gender;
  onChange?: (value: Gender) => void;
}

const GenderSelect: React.FC<GenderSelectProps> = ({
  value: propValue,
  onChange,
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
    <div className="w-full max-w-xs mx-auto">
      <div className="relative bg-gray-100 rounded-md p-1">
        <div
          aria-hidden
          className="absolute inset-y-0.5 left-0.5 rounded-md bg-background shadow-sm transform transition-all duration-200 ease-in-out"
          style={{
            width: "calc(50% - 1px)",
            transform: `translateX(${value === "male" ? 0 : "100%"})`,
          }}
        />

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
