import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LANGUAGES } from "@/constants/locale";
import { cn } from "@/lib/utils";
import {
  consultationPlans,
  defaultDoctorProfile,
  userCards,
} from "@/mock-data";
import { Phone, RefreshCw, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface CallDialogProps {
  doctorName?: string;
  doctorImage?: string;
  specializations?: string[];
  experience?: string;
  consultationPrice?: string;
  rating?: number;
  children: React.ReactNode;
}

export default function CallDialog({
  doctorName = defaultDoctorProfile.name,
  doctorImage = "/placeholder-doctor.png",
  specializations = defaultDoctorProfile.specializations,
  experience = defaultDoctorProfile.experience,
  consultationPrice = `1 daq/ ${defaultDoctorProfile.consultationPrice.amount} ${defaultDoctorProfile.consultationPrice.currency}`,
  rating = 4.5,
  children,
}: CallDialogProps) {
  const { t } = useTranslation();
  const [selectedPlan, setSelectedPlan] = useState(consultationPlans[0].id);
  const [plansCarouselApi, setPlansCarouselApi] = useState<CarouselApi>();
  const [cardsCarouselApi, setCardsCarouselApi] = useState<CarouselApi>();
  const [currentCardSlide, setCurrentCardSlide] = useState(0);
  const [currentPlanSlide, setCurrentPlanSlide] = useState(0);

  useEffect(() => {
    if (!plansCarouselApi) return;

    const onSelect = () => {
      setCurrentPlanSlide(plansCarouselApi.selectedScrollSnap());
    };

    plansCarouselApi.on("select", onSelect);
    return () => {
      plansCarouselApi.off("select", onSelect);
    };
  }, [plansCarouselApi]);

  useEffect(() => {
    if (!cardsCarouselApi) return;

    const onSelect = () => {
      setCurrentCardSlide(cardsCarouselApi.selectedScrollSnap());
    };

    cardsCarouselApi.on("select", onSelect);
    return () => {
      cardsCarouselApi.off("select", onSelect);
    };
  }, [cardsCarouselApi]);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 gap-0 rounded-2xl overflow-hidden">
        <DialogHeader className="p-4">
          <div className="px-5 pb-4">
            <div className="flex gap-4">
              <img
                src={doctorImage}
                alt={doctorName}
                className="w-[96px] h-[96px] rounded-xl object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between pb-2 border-b">
                  <h3 className="font-bold font-montserrat text-[18px] text-sp-text">
                    {doctorName}
                  </h3>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-medium">{rating}</span>
                    <Star className="w-4 h-4 fill-primary text-primary" />
                  </div>
                </div>
                <div className="flex flex-col mt-2">
                  <p className="text-[12px] text-sp-text-muted font-montserrat font-semibold mt-1">
                    {t("landing-parts.doctor-profile.specialization")}{" "}
                    <span className="text-sp-text">
                      {specializations.join(", ")}
                    </span>
                  </p>
                  <p className="text-[12px] mt-2 text-sp-text-muted font-montserrat font-semibold">
                    {t("landing-parts.doctor-profile.experience")}{" "}
                    <span className="text-sp-text">{experience}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="px-5 pb-4">
            <p className="text-[13px] text-gray-500 font-montserrat mb-3">
              {t("landing-parts.doctor-profile.consultation-language")}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {LANGUAGES.map((lang) => (
                  <img
                    key={lang.value}
                    src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                    alt={lang.label}
                    className="w-7 h-7 p-1 bg-sp-gray-bg rounded-full object-cover"
                  />
                ))}
              </div>
              <p className="font-semibold font-montserrat text-[16px] text-sp-text">
                {consultationPrice}
              </p>
            </div>
          </div>
        </DialogHeader>
        <div className="px-5 pb-6 overflow-hidden">
          <Carousel
            setApi={setPlansCarouselApi}
            className="w-full"
            opts={{ align: "start", slidesToScroll: 1 }}
          >
            <CarouselContent className="-ml-2">
              {consultationPlans.map((plan, index) => (
                <CarouselItem key={plan.id} className="pl-2 basis-1/3 min-w-0">
                  <button
                    onClick={() => {
                      setSelectedPlan(plan.id);
                      if (
                        index >= currentPlanSlide + 2 &&
                        index < consultationPlans.length - 1
                      ) {
                        plansCarouselApi?.scrollNext();
                      }
                      if (index <= currentPlanSlide && currentPlanSlide > 0) {
                        plansCarouselApi?.scrollPrev();
                      }
                    }}
                    className={cn(
                      "w-full py-3 px-1 rounded-xl text-center transition-all",
                      selectedPlan === plan.id
                        ? "bg-primary text-white"
                        : "bg-sp-pink-light text-primary"
                    )}
                  >
                    <p className="font-bold font-montserrat text-[14px]">
                      {plan.label}
                    </p>
                    <p className="text-[11px] font-montserrat opacity-80 mt-1">
                      {plan.sublabel}
                    </p>
                    <p className="font-bold font-montserrat text-[13px] mt-1">
                      {plan.price.toLocaleString()} {plan.currency}
                    </p>
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
        <div className="px-5 pb-4">
          <p className="text-[12px] text-sp-text font-montserrat leading-5">
            1 daqiqalik tibbiy maslahat narxi: 7,000 UZS
          </p>
          <p className="text-[12px] text-sp-text font-montserrat leading-5">
            Har bir daqiqa uchun hisobingizdan 7,000 UZS yechib olinadi.
          </p>
          <p className="text-[12px] text-primary font-montserrat leading-5 mt-2">
            Shifokor bilan video qo'ng'iroqning o'rtacha narxi: 70,000 UZS
          </p>
        </div>
        <div className="px-5 pb-4">
          <Carousel
            setApi={setCardsCarouselApi}
            className="w-full"
            opts={{ align: "start" }}
          >
            <CarouselContent className="-ml-2">
              {userCards.map((card) => (
                <CarouselItem key={card.id} className="pl-2 basis-full">
                  <div className="bg-gradient-to-br from-primary to-sp-red-dark rounded-2xl p-5 text-white min-h-[180px]">
                    <div className="flex justify-between items-start mb-5">
                      <div>
                        <p className="text-[11px] opacity-70">Umumiy balans</p>
                        <p className="text-2xl font-bold font-montserrat mt-1">
                          {card.balance.toLocaleString()} {card.currency}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-white font-bold text-lg">+</span>
                        <span className="font-bold text-sm">plusmed</span>
                      </div>
                    </div>
                    <p className="text-[12px] opacity-70 mb-2">
                      {card.holderName}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="font-mono text-[15px] tracking-wider">
                        {card.cardNumber}
                      </p>
                      <RefreshCw className="w-4 h-4 opacity-70" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
              <CarouselItem className="pl-2 basis-full">
                <div className="bg-gray-100 rounded-2xl p-5 min-h-[180px] flex items-center justify-center border-2 border-dashed border-gray-300">
                  <p className="text-primary font-medium font-montserrat text-[15px]">
                    Yangi karta qo'shish
                  </p>
                </div>
              </CarouselItem>
            </CarouselContent>
          </Carousel>
          <div className="flex justify-center gap-2 mt-4">
            {[...Array(userCards.length + 1)].map((_, index) => (
              <button
                key={index}
                onClick={() => cardsCarouselApi?.scrollTo(index)}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all",
                  currentCardSlide === index ? "bg-primary w-5" : "bg-gray-300"
                )}
              />
            ))}
          </div>
        </div>
        <div className="p-5 pt-2">
          <Button className="w-full !bg-primary hover:!bg-sp-btn-hover rounded-xl h-12 text-white font-montserrat font-medium text-[16px]">
            <Phone className="w-5 h-5 mr-2" />
            Chaqiruv
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
