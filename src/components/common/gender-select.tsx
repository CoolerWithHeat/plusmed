import { useState } from "react";

type Gender = "male" | "female";

interface GenderSelectProps {
  value?: Gender;
  onChange?: (value: Gender) => void;
}

const GenderSelect: React.FC<GenderSelectProps> = ({
  value: propValue,
  onChange,
}) => {
  const [value, setValue] = useState<Gender>(propValue || "male");

  const handleSelect = (v: Gender) => {
    setValue(v);
    if (onChange) onChange(v);
  };

  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="relative bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
        <div
          aria-hidden
          className="absolute inset-y-0.5 left-0.5 rounded-md bg-white dark:bg-gray-900 shadow-sm transform transition-all duration-200 ease-in-out"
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
                ? "text-blue-600 dark:text-blue-400"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            
            <span>Мужчина</span>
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
            <span>Женщина</span>
          </button>
        </div>
      </div>

      <select
        value={value}
        onChange={(e) => handleSelect(e.target.value as Gender)}
        className="sr-only"
        aria-label="Выберите пол"
      >
        <option value="male">Мужчина</option>
        <option value="female">Женщина</option>
      </select>
    </div>
  );
};

export default GenderSelect;