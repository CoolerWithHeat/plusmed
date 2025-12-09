import { useTranslation } from "react-i18next";
import heroStat from "@/assets/hero-stat.png";
import vector from "@/assets/vector-half.svg";
import { Button } from "@/components";
import { H1 } from "@/components/typography";
import HeroStats from "./hero-stats";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="xl:h-900 h-[calc(120vh-100px)] flex flex-col justify-center">
      <img
        src={vector}
        alt="vector-half"
        className="absolute -left-3 top-14 h-700 xl:block"
      />

      <img
        src={heroStat}
        alt="vector"
        className="absolute right-0 top-20 xl:w-600 2xl:w-800 xl:h-580 hidden xl:block"
      />

      <div className="lg:space-y-28 space-y-10 flex flex-col justify-center items-center overflow-hidden relative">
        <div className="flex items-center justify-between container mx-auto">
          <div className="flex flex-col items-start text-left w-full gap-5 max-w-2xl">
            <H1 className="text-primary font-bold min-w-400 !leading-tight">
              {t("landing-parts.hero.title")}
            </H1>

            <span className="font-medium text-[hsla(218, 100%, 7%, 1)] leading-7 font-montserrat max-w-xl">
              {t("landing-parts.hero.description")}
            </span>

            <div className="mt-3" />
            <Button className="border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium">
              {t("landing-parts.hero.cta")}
            </Button>
          </div>
        </div>
        <HeroStats />
      </div>
    </div>
  );
};

export default Hero;
