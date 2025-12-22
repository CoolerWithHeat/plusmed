import { Phone, RefreshCw, Star, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CardIcon from "@/components/icons/card-icon";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { LANGUAGES } from "@/constants/locale";
import { cn } from "@/lib/utils";
import { userCards } from "@/mock-data";
import { DoctorsAPI, type TariffCard } from "@/services/docstors";
import { useDoctorStore } from "../_store/doctor-store";

interface CallDialogProps {
	children: React.ReactNode;
}

export default function CallDialog({ children }: CallDialogProps) {
	const { t } = useTranslation();
	const navigate = useNavigate();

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
	const [topUpAmount, setTopUpAmount] = useState("");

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
					<Carousel className="w-full" opts={{ align: "start", slidesToScroll: 1 }}>
						<CarouselPrevious
							iconSize={24}
							variant={"customizable"}
							className="left-0 md:-left-4 w-10 h-10 p-0  bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30 py-5"
						/>
						<CarouselNext
							iconSize={24}
							variant={"customizable"}
							className="right-0 w-10 h-10 p-0 md:-right-2 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none z-30 rounded-full py-5"
						/>
						<CarouselContent className="-ml-2">
							{loadingTariffs ? (
								[1, 2, 3].map((index) => (
									<CarouselItem key={index} className="pl-2 basis-1/3 min-w-0">
										<div className="w-full py-2 px-2 rounded-2xl bg-[#FFE4EA] animate-pulse min-h-14 flex flex-col items-center justify-center gap-2">
											<div className="h-4 w-16 bg-gray-300 rounded"></div>
											<div className="h-3 w-12 bg-gray-300 rounded"></div>
											<div className="h-4 w-20 bg-gray-300 rounded"></div>
										</div>
									</CarouselItem>
								))
							) : consultationPlans.length === 0 ? (
								<div className="text-center py-6 text-gray-500">
									No tariff plans available
								</div>
							) : (
								consultationPlans.map((plan) => (
									<CarouselItem key={plan.id} className="pl-2 basis-1/3 min-w-0">
										<button
											type="button"
											onClick={() => setSelectedPlan(String(plan.id))}
											className={cn(
												"w-full py-2 px-2 rounded-2xl text-center transition-all flex flex-col items-center justify-center min-h-14",
												selectedPlan === String(plan.id)
													? "bg-primary text-white"
													: "bg-[#FFE4EA] text-primary",
											)}
										>
											<p className="font-bold font-montserrat text-sm mb-2">{plan.name}</p>
											<p className="text-sm font-montserrat font-medium mb-3">
												{plan.timeName}
											</p>
											<p className="font-bold font-montserrat text-sm">
												{plan.price.toLocaleString()} so'm
											</p>
										</button>
									</CarouselItem>
								))
							)}
						</CarouselContent>
					</Carousel>
				</div>
				<div className="px-5 pb-4">
					<h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-4">
						{t("landing-parts.doctor-profile.select-card")}
					</h4>
					<Carousel
						setApi={setCardsCarouselApi}
						className="w-full"
						opts={{ align: "start" }}
					>
						<CarouselContent className="-ml-2">
							{userCards.map((card) => (
								<CarouselItem key={card.id} className="pl-2 basis-full">
									<div className="relative rounded-2xl p-5 text-white min-h-44 overflow-hidden">
										<div className="absolute inset-0">
											<CardIcon />
										</div>
										<div className="relative z-10">
											<div className="flex justify-between items-start mb-5">
												<div>
													<p className="text-xs opacity-70">
														{t("landing-parts.doctor-profile.call-dialog.total-balance")}
													</p>
													<p className="text-2xl font-bold font-montserrat mt-1">
														{card.balance.toLocaleString()} {card.currency}
													</p>
													{card.balance < totalCost && (
														<p className="text-xs text-yellow-300 mt-1">
															{t("landing-parts.doctor-profile.insufficient-balance")}
														</p>
													)}
												</div>
												<Button
													type="button"
													onClick={() => setIsTopUpDialogOpen(true)}
													className="!bg-white hover:!bg-white/80 text-gray-900 rounded-lg px-4 py-2 text-sm font-semibold font-montserrat"
												>
													{t("landing-parts.doctor-profile.top-up")}
												</Button>
											</div>

											<p className="text-xs opacity-70 mb-2">{card.holderName}</p>
											<div className="flex items-center gap-2">
												<p className="font-mono text-base tracking-wider">
													{card.cardNumber}
												</p>
												<RefreshCw className="w-4 h-4 opacity-70" />
											</div>
										</div>
									</div>
								</CarouselItem>
							))}
							<CarouselItem className="pl-2 basis-full">
								<button
									type="button"
									onClick={() => navigate("/dashboard/credit-cards")}
									className="w-full bg-gray-100 rounded-2xl p-5 min-h-44 flex items-center justify-center border-2 border-dashed border-gray-300 hover:bg-gray-200 hover:border-primary transition-all cursor-pointer"
								>
									<p className="text-primary font-medium font-montserrat text-lg">
										{t("landing-parts.doctor-profile.call-dialog.add-new-card")}
									</p>
								</button>
							</CarouselItem>
						</CarouselContent>
					</Carousel>
					<div className="flex justify-center gap-2 mt-4">
						{[...Array(userCards.length + 1)].map((_, index) => (
							<button
								type="button"
								key={index}
								onClick={() => cardsCarouselApi?.scrollTo(index)}
								className={cn(
									"w-2.5 h-2.5 rounded-full transition-all",
									currentCardSlide === index ? "bg-primary w-5" : "bg-gray-300",
								)}
							/>
						))}
					</div>
				</div>
				<Dialog open={isTopUpDialogOpen} onOpenChange={setIsTopUpDialogOpen}>
					<DialogContent className="sm:max-w-md">
						<div className="flex justify-between items-center mb-4">
							<h3 className="text-lg font-bold font-montserrat">
								{t("landing-parts.doctor-profile.top-up-card")}
							</h3>
						</div>
						<div className="mb-4">
							<div className="grid grid-cols-4 gap-3">
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<img src="/payment-icons/payme.png" alt="Payme" className="w-full" />
								</Button>
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<img src="/payment-icons/click.png" alt="Click" className="w-full" />
								</Button>
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<img src="/payment-icons/ubank.png" alt="Ubank" className="w-full" />
								</Button>
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<img
										src="/payment-icons/visa-mastercard.png"
										alt="Visa/Mastercard"
										className="w-full"
									/>
								</Button>
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<img
										src="/payment-icons/zoodpay.png"
										alt="Zoodpay"
										className="w-full"
									/>
								</Button>
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<div className="text-center">
										<div className="text-2xl">%</div>
										<div className="text-xs">Coupon</div>
									</div>
								</Button>
								<Button
									variant="outline"
									className="p-3 bg-gray-50 hover:bg-gray-100 h-auto"
								>
									<div className="text-center">
										<div className="text-2xl">$</div>
										<div className="text-xs">Cash</div>
									</div>
								</Button>
							</div>
						</div>
						<div className="mb-4">
							<label className="text-sm font-semibold mb-2 block">
								{t("landing-parts.doctor-profile.enter-amount")}
							</label>
							<Input
								type="text"
								value={topUpAmount}
								onChange={(e) => setTopUpAmount(e.target.value)}
								placeholder="0 UZS"
								className="w-full h-12"
							/>
							<div className="grid grid-cols-4 gap-2 mt-3">
								{[50000, 70000, 100000, 130000, 150000, 170000, 200000].map(
									(amount) => (
										<Button
											key={amount}
											type="button"
											variant="ghost"
											onClick={() => setTopUpAmount(amount.toString())}
											className="py-2 text-sm text-gray-600 hover:text-primary h-auto"
										>
											{amount.toLocaleString()}
										</Button>
									),
								)}
							</div>
						</div>
						<Button
							type="button"
							onClick={() => {
								setIsTopUpDialogOpen(false);
								setTopUpAmount("");
							}}
							className="w-full !bg-gray-400 hover:!bg-gray-500 text-white rounded-lg h-12 font-semibold"
						>
							{t("landing-parts.doctor-profile.top-up")}
						</Button>
					</DialogContent>
				</Dialog>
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
