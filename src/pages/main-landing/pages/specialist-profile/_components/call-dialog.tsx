import { Phone, Star, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { TopUpDialog } from "@/components/common/transfer-money-modal";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LANGUAGES } from "@/constants/locale";
import { CreditCardsAPI } from "@/services/credit-cards";
import { DoctorsAPI, type TariffCard } from "@/services/doctors";
import { useDoctorStore } from "../_store/doctor-store";
import { PaymentCardCarousel, TariffPlanCarousel } from "./_shared";
import type { ICard } from "./_shared/payment-card-carousel";

interface CallDialogProps {
  children: React.ReactNode;
}

export default function CallDialog({ children }: CallDialogProps) {
  const { t } = useTranslation();

  const { selectedDoctor } = useDoctorStore();

  const doctorName = selectedDoctor?.fullName || "Doctor";
  const doctorImage =
    selectedDoctor?.profileImageUrl || "/placeholder-doctor.png";
  const specializations = selectedDoctor?.speciality || [];
  const experience = selectedDoctor
    ? `${selectedDoctor.experience} ${t("common.year")}`
    : "";
  const consultationPrice = selectedDoctor
    ? `1 ${t(
        "landing-parts.doctor-profile.minute"
      )} / ${selectedDoctor.fee.toLocaleString()} UZS`
    : `1 ${t("landing-parts.doctor-profile.minute")} / 0 UZS`;
  const rating = selectedDoctor?.rating || 4.5;

  const doctorLanguages = LANGUAGES.filter((lang) =>
    selectedDoctor?.consultationLanguages?.some((docLang) =>
      lang.value.toLowerCase().startsWith(docLang.toLowerCase())
    )
  );

  const doctorsAPI = new DoctorsAPI();
  const { data: tariffData, isLoading: loadingTariffs } =
    doctorsAPI.useFetchTariffCards(selectedDoctor?.id || "");

  const creditCardsAPI = new CreditCardsAPI();
  const { data: cardsResponse } = creditCardsAPI.useGetCardsList();
  const cards = cardsResponse?.data || [];

  const consultationPlans: TariffCard[] = useMemo(() => {
    if (!tariffData?.data) return [];
    return Array.isArray(tariffData.data) ? tariffData.data : [];
  }, [tariffData?.data]);

  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [cardsCarouselApi, setCardsCarouselApi] = useState<CarouselApi>();
  const [currentCardSlide, setCurrentCardSlide] = useState(0);
  const [isTopUpDialogOpen, setIsTopUpDialogOpen] = useState(false);

  useEffect(() => {
    if (consultationPlans.length > 0 && !selectedPlan) {
      setSelectedPlan(String(consultationPlans[0].id));
    }
  }, [consultationPlans, selectedPlan]);

  // Calculate consultation cost
  const selectedTariff = consultationPlans.find(
    (plan) => String(plan.id) === selectedPlan
  );
  const consultationDuration = selectedTariff?.duration || 10;
  const totalCost =
    selectedTariff?.price && selectedTariff.price > 0
      ? selectedTariff.price
      : (selectedDoctor?.fee || 0) * consultationDuration;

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
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-[400px] p-0 gap-0 rounded-3xl overflow-hidden border-none shadow-xl"
      >
        {/* Header with close button */}
        <div className="flex justify-end px-4 pt-3 pb-0">
          <DialogClose className="rounded-full p-2 mr-2 mb-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </DialogClose>
        </div>

        {/* Doctor Info Section */}
        <div className="px-5 pb-3">
          <div className="flex gap-3">
            <img
              src={doctorImage}
              alt={doctorName}
              className="w-20 h-25 rounded-xl object-cover flex-shrink-0 shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-bold font-montserrat text-base dark:text-gray-300 text-[#000D24] leading-tight text-wrap">
                  {doctorName}
                </h3>
                <div className="flex items-center gap-0.5 bg-danger/10 px-2 py-0.5 rounded-full flex-shrink-0">
                  <span className="text-xs font-semibold text-danger">
                    {rating}
                  </span>
                  <Star className="w-3 h-3 fill-danger text-danger" />
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] text-text-secondary font-montserrat leading-tight">
                  <span className="font-semibold dark:text-gray-300">
                    {t("landing-parts.doctor-profile.specialization")}:
                  </span>{" "}
                  <span className="text-[#000D24] dark:text-gray-300 font-medium">
                    {specializations.join(", ")}
                  </span>
                </p>
                <p className="text-[11px] text-text-secondary font-montserrat leading-tight">
                  <span className="font-semibold dark:text-gray-300">
                    {t("landing-parts.doctor-profile.experience")}:
                  </span>{" "}
                  <span className="text-[#000D24] font-medium dark:text-gray-300">
                    {experience}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Consultation Language & Price Section */}
        <div className="px-5 pb-3 border-b border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-600 dark:text-gray-400 font-montserrat mb-2 font-medium">
            {t("landing-parts.doctor-profile.consultation-language")}
          </p>
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1.5 flex-wrap">
              {doctorLanguages.length > 0 ? (
                doctorLanguages.map((lang) => (
                  <div
                    key={lang.value}
                    className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden flex items-center justify-center shadow-sm"
                  >
                    <img
                      src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                      alt={lang.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))
              ) : (
                <span className="text-xs text-gray-400 dark:text-gray-500 italic">
                  {t("landing-parts.doctor-profile.no-languages")}
                </span>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold font-montserrat text-sm text-primary whitespace-nowrap">
                {consultationPrice}
              </p>
            </div>
          </div>
        </div>
        <div className="px-5 py-4 bg-gray-50/50 dark:bg-gray-800/50">
          <TariffPlanCarousel
            plans={consultationPlans}
            isLoading={loadingTariffs}
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />
        </div>

        {/* Payment Card Section */}
        <div className="px-5 py-4">
          <h4 className="text-sm font-bold font-montserrat text-[#000D24] dark:text-gray-300 mb-3">
            {t("landing-parts.doctor-profile.select-card")}
          </h4>
          <PaymentCardCarousel
            onTopUp={() => setIsTopUpDialogOpen(true)}
            carouselApi={cardsCarouselApi}
            setCarouselApi={setCardsCarouselApi}
            currentSlide={currentCardSlide}
            onSlideChange={setCurrentCardSlide}
            cards={cards as ICard[]}
          />
        </div>

        <TopUpDialog
          onSubmit={(values) => console.log(values)}
          open={isTopUpDialogOpen}
          onOpenChange={setIsTopUpDialogOpen}
        />

        {/* Call Button */}
        <div className="px-5 pb-5 pt-2">
          <Button className="w-full !bg-primary hover:!bg-primary dark:hover:!bg-primary/90 active:!bg-primary rounded-xl h-11 text-white font-montserrat font-semibold text-sm  transition-all duration-200">
            <Phone className="w-4 h-4 mr-2 text-white fill-white" />
            {t("landing-parts.doctor-profile.call-dialog.call-button")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
