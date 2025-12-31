import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { Drug } from "@/types/drugs";
import { Card } from "../ui/card";

const DragCard = ({
  variant = "row",
  data,
  category,
}: {
  variant?: "row" | "col";
  data?: Drug;
  category: string;
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Card
      tabIndex={0}
      className={cn(
        variant === "row"
          ? "h-[150px] grid p-2 items-center border col-span-1"
          : "h-[11rem] col-span-1 flex flex-col p-4 items-center space-y-4 sm:h-[13rem]",
        "hover:border-primary focus:ring-2 focus:ring-primary user-select-none cursor-pointer overflow-hidden",
        "grid-cols-7 sm:grid-cols-7 lg:grid-cols-7 select-none"
      )}
      onClick={() => navigate(`/medicine/${category}/${data?.slug}`)}
    >
      <div
        className={cn(
          variant === "row" && " col-span-2 w-25 h-25",
          variant === "row"
            ? "sm:col-span-1 md:col-span-2 "
            : "w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 xl:w-25 xl:h-25"
        )}
      >
        <img
          src={data?.imageUrl}
          alt={data?.name}
          className={
            "w-full h-full sm:object-contain md:object-cover lg:object-cover xl:object-contain"
          }
        />
      </div>
      <div
        className={cn(
          variant === "row"
            ? "col-span-5 space-y-1 sm:col-span-5"
            : "w-full space-y-2"
        )}
      >
        <h3
          className={cn(
            variant === "row" ? "text-lg" : "text-md text-center",
            "font-semibold text-wrap line-clamp-2"
          )}
          title={data?.name}
        >
          {data?.name}
        </h3>
        <ul className={variant === "row" ? "space-y-1" : "hidden"}>
          <li className="flex items-center ">
            <b className="text-sm font-semibold text-nowrap">
              {t("landing-parts.medicine.country")}:
            </b>
            <span
              className="text-sm line-clamp-1"
              title={data?.producerCountry}
            >
              {data?.producerCountry}
            </span>
          </li>
          <li className="flex items-start">
            <b className="text-sm font-semibold text-nowrap">
              {t("landing-parts.medicine.activeIngredient")}{" "}
            </b>
            <span
              className="text-sm line-clamp-1"
              title={data?.activeIngredient}
            >
              {data?.activeIngredient ? data?.activeIngredient : "-"}
            </span>
          </li>
          <li className="flex items-center">
            <b className="text-sm font-semibold">
              {t("landing-parts.medicine.category")}:
            </b>
            <span className="text-sm line-clamp-1" title={data?.category}>
              {data?.category}
            </span>
          </li>
        </ul>
      </div>
    </Card>
  );
};

export default DragCard;
