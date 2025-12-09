import { useTranslation } from "react-i18next";
import heroStat from "@/assets/hero-stat.svg";
import vector from "@/assets/vector-half.svg";
import vectorHalf from "@/assets/vector-half.svg";
import { Button } from "@/components/ui";
import HeroStats from "./hero-stats";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <>
      <div style={{ backgroundImage: `url(${vectorHalf})` }} className="min-h-[calc(60vh-50px)] xl:min-h-[calc(100vh-100px)] flex flex-col justify-center overflow-hidden relative " >
            <img
            src={vector}
            alt=""
            className="absolute -left-[2px] -top-[1px] h-500px xl:h-800 hidden xl:block"
          />

          <img
            src={heroStat}
            alt=""
            className="absolute -right-[50px] top-[360px] xl:top-[67px]  xl:w-[590px] 2xl:w-[790px] xl:h-[580px] hidden  xl:block"
          />

        <div className="flex items-center justify-between container mx-auto ">
      

          <div className="flex flex-col items-start text-left w-full gap-5 max-w-2xl">
            <h1 className="text-primary text-4xl md:text-6xl leading-tight font-bold min-w-400">
              {t("landing-parts.hero.title")}
            </h1>


              <span className="font-medium text-[hsla(218, 100%, 7%, 1)] leading-7 font-montserrat">
              {t("landing-parts.hero.description")}
            </span>
    

            <div className="mt-3" />
            <Button className="border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium">
              {t("landing-parts.hero.cta")}
            </Button>
          </div>

        </div>
      </div>
      <div className="xl:my-3">
        <HeroStats />
      </div>
    </>
  );
};

export default Hero;
