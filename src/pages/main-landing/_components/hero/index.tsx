import { useTranslation } from "react-i18next";
import heroStat from "@/assets/hero-stat.png";
import vector from "@/assets/vector-half.svg";
import { Button } from "@/components/ui";
import HeroStats from "./hero-stats";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="xl:h-[860px] h-screen flex flex-col justify-center">
      <img
        src={vector}
        alt="vector-half"
        className="absolute -left-[10px] top-[50px] h-800 hidden xl:block"
      />

      <img
        src={heroStat}
        alt="vector"
        className="absolute right-0 top-[80px] xl:w-[590px] 2xl:w-[790px] xl:h-[580px] hidden xl:block"
      />

      <div className="space-y-28 flex flex-col justify-center items-center overflow-hidden relative">
        <div className="flex items-center justify-between container mx-auto">
          <div className="flex flex-col items-start text-left w-full gap-5 max-w-2xl">
            <h1 className="text-primary text-4xl md:text-6xl leading-snug font-bold min-w-400">
              {t("landing-parts.hero.title")}
            </h1>

            <span className="font-medium text-[hsla(218, 100%, 7%, 1)] leading-7 font-montserrat max-w-xl">
              {t("landing-parts.hero.description")}
            </span>

            <div className="mt-3" />
            <Button className="border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium">
              {t("landing-parts.hero.cta")}
            </Button>
          </div>
        </div>

        <div className="flex w-full">
          <HeroStats />
        </div>
      </div>
    </div>
  );
};

export default Hero;
