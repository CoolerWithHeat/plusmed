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

  const index = value === "male" ? 0 : 1;

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Контейнер с ползунком */}
      <div className="relative bg-[#F5F7FA] w-full rounded-xl py-1">
        {/* Ползунок */}
        <div
          aria-hidden
          className="absolute inset-y-1 left-1 rounded-xl bg-[#E90D331A] border border-pink-300 transform transition-all duration-300 ease-in-out"
          style={{
            width: `calc(50% - 5px)`,
            transform: `translateX(${index * 100}%)`,
          }}
        />

        {/* Кнопки */}
        <div className="relative z-20 flex items-center justify-between">
          <button
            type="button"
            role="tab"
            aria-selected={value === "male"}
            onClick={() => handleSelect("male")}
            className={`flex-1 py-2 flex items-center justify-center text-sm font-medium transition-colors duration-300 ease-in-out gap-2 ${
              value === "male" ? "text-red-600" : "text-slate-400"
            }`}
          >
            <img
              src={value === "male" ? "/icons/activ-man.svg" : "/icons/man.svg"}
              alt="Мужчина"
             
            />
            <span className="hidden sm:inline">Мужчина</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={value === "female"}
            onClick={() => handleSelect("female")}
            className={`flex-1 py-2 flex items-center justify-center text-sm font-medium transition-colors duration-300 ease-in-out gap-2 ${
              value === "female" ? "text-red-600" : "text-slate-400"
            }`}
          >
            <img
              src={
                value === "female"
                  ? "/icons/activ-women.svg"
                  : "/icons/women.svg"
              }
              alt="Женщина"
             
            />
            <span className="hidden sm:inline">Женщина</span>
          </button>
        </div>
      </div>

      {/* Скрытый select для доступности */}
      <select
        value={value}
        onChange={(e) => handleSelect(e.target.value as Gender)}
        className="sr-only"
        aria-hidden={false}
      >
        <option value="male">male</option>
        <option value="female">female</option>
      </select>
    </div>
  );
};

export default GenderSelect;
