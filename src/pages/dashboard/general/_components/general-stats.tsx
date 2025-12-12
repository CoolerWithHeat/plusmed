import { useTranslation } from "react-i18next";


export default function GeneralStats() {
     const { t } = useTranslation();

  return (
  
           <div className=" flex flex-col w-200 ">
              <h2 className="text-2xl font-montserrat">
                {t("dashboard.general.hello")}{" "}
                <span className="text-2xl font-montserrat font-bold">
                   {" "}Sherzod!
                </span>
              </h2>
              <p className="">ID: 9983210</p>
              <span>+998 88 292 09 22</span>
            </div>
  
  )
}
