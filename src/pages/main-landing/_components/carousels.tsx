import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components";
import type { ISpecialities } from "@/types/specialities";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";

export default function Carousels({
  specialists,
  isLoading,
  navPosition = "sides",
  onClick,
}: {
  specialists: Array<ISpecialities>;
  isLoading: boolean;
  carouselControlVariant?: "customizable" | "default";
  navPosition?: "sides" | "top-right";
  onClick?: (specialtyCode: string) => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="relative">
        <div className="flex gap-2 md:gap-4 overflow-hidden">
          {[...Array(10)].map((_, idx) => (
            <div
              key={idx}
              className="w-[120px] h-[120px] rounded-3xl bg-gray-200 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!specialists || specialists.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p>{t("common.noDataFound")}</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <Carousel
        className="w-full"
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: "auto",
          axis: "x",
          breakpoints: {
            "(min-width: 768px)": {
              slidesToScroll: 1,
            },
          },
        }}
      >
        <CarouselContent className="-ml-2 md:-ml-4 gap-x-5 pl-4 md:pl-8 last:pl-5">
          {specialists?.map((specialty) => (
            <CarouselItem
              key={specialty.id}
              className="select-none basis-auto w-[120px] h-[125px] pl-2 md:pl-4 my-2"
            >
              <Card
                onClick={() => {
                  if (onClick && typeof onClick === "function") {
                    onClick(specialty.code);
                  } else {
                    navigate(
                      `/specialists?profession=${encodeURIComponent(
                        specialty.code
                      )}`
                    );
                  }
                }}
                className="w-[120px] h-[125px] rounded-xl border border-gray-100 hover:drop-shadow-[0_1px_9px_hsla(0,0%,0%,0.05)] bg-background transition-all duration-300 cursor-pointer group py-4 dark:border-gray-600"
              >
                <CardContent className="p-0 flex flex-col items-center justify-between h-full">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-300">
                    <img
                      src={getIconForSpecialtyCode(specialty.code)}
                      alt={specialty.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h5
                    title={specialty.name}
                    className="text-center w-full truncate px-3 text-sm text-text-saturation transition-colors duration-300 font-medium font-montserrat"
                  >
                    {specialty.name}
                  </h5>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        {navPosition === "top-right" ? (
          <div className="absolute -top-12 right-0 flex gap-2">
            <CarouselPrevious
              iconSize={20}
              variant={"customizable"}
              className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,90%)] shadow-none hover:shadow-none rounded-full dark:bg-[hsl(348,81%,15%)] dark:hover:bg-[hsl(348,81%,20%)]"
            />
            <CarouselNext
              iconSize={20}
              variant={"customizable"}
              className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,90%)] shadow-none hover:shadow-none rounded-full dark:bg-[hsl(348,81%,15%)] dark:hover:bg-[hsl(348,81%,20%)]"
            />
          </div>
        ) : (
          <>
            <CarouselPrevious
              iconSize={24}
              variant={"customizable"}
              className="left-0 md:-left-6 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
            />
            <CarouselNext
              iconSize={24}
              variant={"customizable"}
              className="right-0 w-10 h-10 p-0 md:-right-2 bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
            />
          </>
        )}
      </Carousel>
    </div>
  );
}
