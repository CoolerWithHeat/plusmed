import { H3 } from "@/components/typography";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { SpecialitiesAPI } from "@/services/specialities";
import type { ISpecialities } from "@/types/specialities";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Carousels from "./carousels";

const { useGetTopSpecialities } = new SpecialitiesAPI();

const SymptomsCarousel = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: specialists, isLoading } = useGetTopSpecialities({
    platform: ClientFetcherEnum.web,
  });

  return (
    <section className="w-full px-4 py-20 md:px-6 lg:px-8">
      <div className="container mx-auto flex flex-col gap-7">
        <H3 className="font-montserrat uppercase leading-10">
          {t("landing-parts.specialists-carousel.title")}
        </H3>
        <Carousels
          specialists={specialists?.data as Array<ISpecialities>}
          isLoading={isLoading}
          onClick={(specialtyCode) => {
            navigate(`/specialists?profession=${specialtyCode}`);
          }}
        />
      </div>
    </section>
  );
};

export default SymptomsCarousel;
