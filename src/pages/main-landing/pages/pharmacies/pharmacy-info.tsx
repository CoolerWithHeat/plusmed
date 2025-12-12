import { useTranslation } from "react-i18next";
export default function PharmacInfo() {
   const { t } = useTranslation();
  return (
      <div className="w-full lg:w-[690px] h-300 md:h-full rounded-lg border border-[#aeadad80] p-5 space-y-3.5">
          <h2 className="text-sm font-bold font-sans">
           {t("landing-parts.pharmacies-details.address")} {" "}
            <span className="font-montserrat font-normal">Samarkand</span>
          </h2>
          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans">
          {t("landing-parts.pharmacies-details.description")}{" "}
            <span className="font-montserrat font-normal">
              Ищете аптеку Gloriamed в Ташкенте, в Узбекистане? ☎️ Телефоны ⚑
              Точный адрес ✔️Список доступных лекарств ⌚Режим работы
            </span>
          </h2>

          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans">
            {t("landing-parts.pharmacies-details.landmark")}{" "}
            <span className="font-montserrat font-normal">Evos Yashnobod</span>
          </h2>

          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans">
           {t("landing-parts.pharmacies-details.work-hours")}{" "}
            <span className="font-montserrat font-normal">
              09:00 - 18:00. Вых.дни: Пн Вт Ср Чт Пт Сб
            </span>
          </h2>

          <div className="border-t w-full"></div>
          <h2 className="text-sm font-bold font-sans">
            {t("landing-parts.pharmacies-details.phone-number")}{" "}
            <span className="font-montserrat font-normal">
              +998 88 090 22 09, +998 20 029 69 22
            </span>
          </h2>
        </div>
  )
}
