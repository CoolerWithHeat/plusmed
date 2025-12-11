import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components";
import { useTranslation } from "react-i18next";

export default function Carousels() {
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
    <div>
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
          <CarouselContent className="-ml-2 md:-ml-4">
            {symptoms.map((symptom, idx) => (
              <CarouselItem key={idx} className="pl-2 md:pl-4 basis-auto my-2">
                <Card className="w-[152px] h-[188px] rounded-3xl border border-gray-100 hover:drop-shadow-[0_1px_9px_hsla(0,0%,0%,0.05)] bg-background transition-all duration-300 cursor-pointer group py-4">
                  <CardContent className="flex flex-col items-center justify-center h-full">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full transition-colors duration-300">
                      <img
                        src={symptom.icon}
                        alt={symptom.disease}
                        className="w-10 h-10 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <p
                      title={symptom.disease}
                      className="text-center w-full line-clamp-2 text-base text-text-color leading-tight transition-colors duration-300 font-medium font-montserrat mt-1"
                    >
                      {symptom.disease}
                    </p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            iconSize={24}
            variant={"customizable"}
            className="left-0 md:-left-6 w-10 h-10 p-0  bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
          />
          <CarouselNext
            iconSize={24}
            variant={"customizable"}
            className="right-0 w-10 h-10 p-0 md:-right-2 bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
          />
        </Carousel>
      </div>
    </div>
  );
}
