import { useTranslation } from "react-i18next";
import { H3 } from "@/components/typography";
import Carousels from "./Carousels";

const SymptomsCarousel = () => {
  const { t } = useTranslation();

  return (
    <section className="w-full px-4 py-20 md:px-6 lg:px-8">
      <div className="container mx-auto flex flex-col gap-7">
        <H3 className="font-montserrat uppercase leading-10">
          {t("landing-parts.specialists-carousel.title")}
        </H3>
        <Carousels />
      </div>
    </section>
  );
};

export default SymptomsCarousel;
