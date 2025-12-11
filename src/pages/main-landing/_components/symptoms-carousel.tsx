import { useTranslation } from "react-i18next";
import { H3 } from "@/components/typography";
import Carousels from "./carousels";

const SymptomsCarousel = () => {
	const { t } = useTranslation();
	const symptoms = [
		{
			id: 1,
			disease: t("landing-parts.specialists-carousel.diabetes"),
			icon: "/icons/diseases/dis-oreders.svg",
		},
		{
			id: 2,
			disease: t("landing-parts.specialists-carousel.heart"),
			icon: "/icons/diseases/heart-issues.svg",
		},
		{
			id: 3,
			disease: t("landing-parts.specialists-carousel.skin"),
			icon: "/icons/diseases/skin-diseases.svg",
		},
		{
			id: 4,
			disease: t("landing-parts.specialists-carousel.headache"),
			icon: "/icons/diseases/headache.svg",
		},
		{
			id: 5,
			disease: t("landing-parts.specialists-carousel.tooth"),
			icon: "/icons/diseases/tooth.svg",
		},
		{
			id: 6,
			disease: t("landing-parts.specialists-carousel.lung"),
			icon: "/icons/diseases/lung-disease.svg",
		},
		{
			id: 7,
			disease: t("landing-parts.specialists-carousel.hormonal"),
			icon: "/icons/diseases/hormonal-disorders.svg",
		},
		{
			id: 8,
			disease: t("landing-parts.specialists-carousel.gynecological"),
			icon: "/icons/diseases/gynecological-problems.svg",
		},
		{
			id: 9,
			disease: t("landing-parts.specialists-carousel.sugary-diabetes"),
			icon: "/icons/diseases/diabetes-mellitus.svg",
		},
	];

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
