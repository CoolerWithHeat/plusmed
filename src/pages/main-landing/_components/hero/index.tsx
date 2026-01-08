import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import vector from "@/assets/vector-half.svg";
import { Button } from "@/components";
import { H1 } from "@/components/typography";
import { cn } from "@/lib/utils";
import HeroStats from "./hero-stats";
import { useAuthStore } from "../../../../stores/auth-store";
import { AuthModalProvider } from "../../../../providers/auth/auth-modal-provider";
import { AuthModal } from "../../../../components/auth-require/auth-dialog";
import { useState } from "react";

const styles = {
  container: "h-full flex flex-col justify-center xl:mt-0 mt-10",
  vector: "absolute -left-3 top-14 lg:h-700 h-500",
  heroImage: "absolute right-0 top-20 xl:h-580",
  contentWrapper:
    "lg:space-y-28 space-y-10 flex flex-col justify-center items-center overflow-hidden relative",
  textSection: "flex flex-col items-start text-left w-full gap-5 max-w-2xl",
  title: "text-primary font-bold min-w-400 !leading-tight",
  description:
    "font-medium text-[hsla(218, 100%, 7%, 1)] leading-7 font-montserrat max-w-xl",
  button:
    "border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium",
};

const Hero = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);

  const {
    auth: { isAuthenticated },
  } = useAuthStore();

  const translations = {
    title: t("landing-parts.hero.title"),
    description: t("landing-parts.hero.description"),
    cta: t("landing-parts.hero.cta"),
  };

  function onBookCall() {
    if (!isAuthenticated) {
      setOpen(true);
      return;
    }
    navigate("/dashboard/doctors");
  }

  return (
    <AuthModalProvider>
      <div className={cn(styles.container, "xl:h-[850px]")}>
        <img
          src={vector}
          alt="Decorative vector background"
          className={cn(styles.vector, "hidden xl:block")}
        />

        <img
          src="/images/hero.png"
          alt="Hero statistics visualization"
          className={cn(styles.heroImage, "xl:w-600 2xl:w-800 hidden xl:block")}
        />

        <div className={styles.contentWrapper}>
          <div className="container mx-auto flex items-center justify-between">
            <div className={styles.textSection}>
              <H1 className={styles.title}>{translations.title}</H1>

              <p className={styles.description}>{translations.description}</p>

              <img
                src="/images/hero.png"
                alt="Hero statistics visualization"
                className={cn(
                  "xl:h-580 md:hidden block ml-10",
                  "max-w-full h-auto",
                )}
              />

              <div className="mt-3" />
              <div className="flex justify-center md:justify-start w-full">
                <Button
                  className="border border-primary rounded-full bg-primary uppercase h-[60px] max-h-[60px] font-montserrat font-semibold text-base px-8"
                  onClick={onBookCall}
                >
                  {t("landing-parts.hero.cta")}
                </Button>
              </div>
            </div>
          </div>
          <HeroStats />
        </div>
      </div>
      <AuthModal open={open} onOpenChange={setOpen} />
    </AuthModalProvider>
  );
};

export default Hero;
