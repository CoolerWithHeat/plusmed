import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components";
import { H3 } from "@/components/typography";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { SpecialitiesAPI } from "@/services/specialities";
import type { ISpecialities } from "@/types/specialities";
import SpecialistsLoading from "./specialists-loading";

const { useGetTopSpecialities } = new SpecialitiesAPI();

const Specialists = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data, isLoading } = useGetTopSpecialities({
    platform: ClientFetcherEnum.web,
  });

  if (isLoading) {
    return <SpecialistsLoading skeletonCount={9} />;
  }

  function onCardClick(card: ISpecialities) {
    navigate(`/specialists?profession=${encodeURIComponent(card?.code)}`);
  }

  return (
    <div className="flex flex-col gap-y-9 items-center py-2">
      <div className="mx-auto container flex flex-col gap-7">
        <H3 className="font-montserrat uppercase leading-10">
          {t("landing-parts.specialists.title")}
        </H3>

        {!data?.data || data?.data.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <p>{t("common.noDataFound")}</p>
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {data?.data?.map((card, index) => (
              <Card
                key={index}
                onClick={() => onCardClick(card)}
                className="border w-full h-full cursor-pointer flex items-center rounded-2xl px-2 py-3.5"
              >
                <CardContent className="flex space-x-4 w-full h-full items-center justify-start px-4">
                  <div className="flex-shrink-0 w-16 h-16 overflow-hidden rounded-full">
                    <img
                      src={card.imageUrl}
                      alt="specialist"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-auto flex flex-col gap-y-1">
                    <h2 className="text-text-saturation font-semibold text-base font-montserrat">
                      {card.name}
                    </h2>
                    <p className="text-text-saturation text-sm leading-snug font-montserrat line-clamp-2">
                      {card.definition}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Link
              to="/specialists"
              className="col-span-1 md:col-span-2 xl:col-span-1"
            >
              <Card className="border w-full h-full flex items-center rounded-2xl transition-colors cursor-pointer py-8 px-6">
                <CardContent className="flex gap-x-4 w-full h-full items-center justify-start px-4">
                  <div className="flex flex-col gap-y-1 flex-1">
                    <h2 className="text-text-saturation font-semibold text-base font-montserrat">
                      {t("landing-parts.specialists.all-specialists")}
                    </h2>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </CardContent>
              </Card>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Specialists;
