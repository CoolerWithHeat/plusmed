import { Phone, Star, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTrigger,
} from "@/components/ui/dialog";
import { LANGUAGES } from "@/constants/locale";
import { userCards } from "@/mock-data";
import { DoctorsAPI, type TariffCard } from "@/services/docstors";
import { useDoctorStore } from "../_store/doctor-store";
import { PaymentCardCarousel, TariffPlanCarousel, TopUpDialog } from "./_shared";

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
		? `1 ${t("landing-parts.doctor-profile.minute")} / ${selectedDoctor.fee.toLocaleString()} UZS`
		: `1 ${t("landing-parts.doctor-profile.minute")} / 0 UZS`;
	const rating = selectedDoctor?.rating || 4.5;

	const doctorLanguages = LANGUAGES.filter((lang) =>
		selectedDoctor?.consultationLanguages?.some((docLang) =>
			lang.value.toLowerCase().startsWith(docLang.toLowerCase()),
		),
	);

	const doctorsAPI = new DoctorsAPI();
	const { data: tariffData, isLoading: loadingTariffs } =
		doctorsAPI.useFetchTariffCards(selectedDoctor?.id || "");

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
		(plan) => String(plan.id) === selectedPlan,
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
				className="sm:max-w-[460px]  p-0 gap-0 rounded-2xl overflow-hidden"
			>
				<div className="flex justify-end p-3 pb-0">
					<DialogClose className="rounded-full p-1 hover:bg-gray-100 transition-colors">
						<X className="w-5 h-5 text-gray-500" />
					</DialogClose>
				</div>
				<div className="px-5 pb-4">
					<div className="flex gap-4">
						<img
							src={doctorImage}
							alt={doctorName}
							className="w-[96px] h-[96px] rounded-xl object-cover"
						/>
						<div className="flex-1">
							<div className="flex items-center justify-between pb-2 border-b">
								<h3 className="font-bold font-montserrat text-lg text-[#000D24]">
									{doctorName}
								</h3>
								<div className="flex items-center gap-1">
									<span className="text-sm font-medium">{rating}</span>
									<Star className="w-4 h-4 fill-danger text-danger" />
								</div>
							</div>
							<div className="flex flex-col mt-2">
								<p className="text-xs text-text-secondary font-montserrat font-semibold mt-1">
									{t("landing-parts.doctor-profile.specialization")}{" "}
									<span className="text-[#000D24]">{specializations.join(", ")}</span>
								</p>
								<p className="text-xs mt-2 text-text-secondary font-montserrat font-semibold">
									{t("landing-parts.doctor-profile.experience")}{" "}
									<span className="text-[#000D24]">{experience}</span>
								</p>
							</div>
						</div>
					</div>
				</div>
				<div className="px-5 pb-4">
					<p className="text-sm text-gray-500 font-montserrat mb-3">
						{t("landing-parts.doctor-profile.consultation-language")}
					</p>
					<div className="flex items-center justify-between">
						<div className="flex gap-2">
							{doctorLanguages.length > 0 ? (
								doctorLanguages.map((lang) => (
									<img
										key={lang.value}
										src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
										alt={lang.label}
										className="w-7 h-7 p-1 bg-[#EDEDED] rounded-full object-cover"
									/>
								))
							) : (
								<span className="text-sm text-gray-400">No languages specified</span>
							)}
						</div>
						<p className="font-semibold font-montserrat text-base text-[#000D24]">
							{consultationPrice}
						</p>
					</div>
				</div>
				<div className="px-5 pb-6 overflow-hidden">
					<TariffPlanCarousel
						plans={consultationPlans}
						isLoading={loadingTariffs}
						selectedPlan={selectedPlan}
						onSelectPlan={setSelectedPlan}
					/>
				</div>
				<div className="px-5 pb-4">
					<h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-4">
						{t("landing-parts.doctor-profile.select-card")}
					</h4>
					<PaymentCardCarousel
						totalCost={totalCost}
						onTopUp={() => setIsTopUpDialogOpen(true)}
						carouselApi={cardsCarouselApi}
						setCarouselApi={setCardsCarouselApi}
						currentSlide={currentCardSlide}
						onSlideChange={setCurrentCardSlide}
						cards={userCards}
					/>
				</div>
				
				<TopUpDialog
					open={isTopUpDialogOpen}
					onOpenChange={setIsTopUpDialogOpen}
				/>
				
				<div className="p-5 pt-2">
					<Button className="w-full !bg-primary hover:!bg-[#c40f2d] rounded-xl h-12 text-white font-montserrat font-medium text-base">
						<Phone className="w-5 h-5 mr-2 text-white fill-white" />
						{t("landing-parts.doctor-profile.call-dialog.call-button")}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
