import { Phone, RefreshCw, Star, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { LANGUAGES } from "@/constants/locale";
import { cn } from "@/lib/utils";
import {
	consultationPlans,
	defaultDoctorProfile,
	userCards,
} from "@/mock-data";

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
	const [cardsCarouselApi, setCardsCarouselApi] = useState<CarouselApi>();
	const [currentCardSlide, setCurrentCardSlide] = useState(0);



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
				className="sm:max-w-[500px]  p-0 gap-0 rounded-2xl overflow-hidden"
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
									<Star className="w-4 h-4 fill-brand-red text-brand-red" />
								</div>
							</div>
							<div className="flex flex-col mt-2">
								<p className="text-[12px] text-text-muted-light font-montserrat font-semibold mt-1">
									{t("landing-parts.doctor-profile.specialization")}{" "}
									<span className="text-[#000D24]">{specializations.join(", ")}</span>
								</p>
								<p className="text-[12px] mt-2 text-text-muted-light font-montserrat font-semibold">
									{t("landing-parts.doctor-profile.experience")}{" "}
									<span className="text-[#000D24]">{experience}</span>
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
									className="w-7 h-7 p-1 bg-[#EDEDED] rounded-full object-cover"
								/>
							))}
						</div>
						<p className="font-semibold font-montserrat text-base text-[#000D24]">
							{consultationPrice}
						</p>
					</div>
				</div>
				<div className="px-5 pb-6 overflow-hidden">
					<Carousel
						className="w-full"
						opts={{ align: "start", slidesToScroll: 1 }}
					>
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
							{consultationPlans.map((plan) => (
								<CarouselItem key={plan.id} className="pl-2 basis-1/3 min-w-0">
									<button
										type="button"
										onClick={() => setSelectedPlan(plan.id)}
										className={cn(
											"w-full py-3 px-1 rounded-xl text-center transition-all",
											selectedPlan === plan.id
												? "bg-primary text-white"
												: "bg-[#FFE4EA] text-primary",
										)}
									>
										<p className="font-bold font-montserrat text-sm">{plan.label}</p>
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
					<p className="text-[12px] text-[#000D24] font-montserrat leading-5">
						{t("landing-parts.doctor-profile.call-dialog.consultation-rate")}
					</p>
					<p className="text-[12px] text-[#000D24] font-montserrat leading-5">
						{t("landing-parts.doctor-profile.call-dialog.charge-per-minute")}
					</p>
					<p className="text-[12px] text-primary font-montserrat leading-5 mt-2">
						{t("landing-parts.doctor-profile.call-dialog.average-call-cost")}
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
									<div className="bg-gradient-to-br from-brand-red to-brand-red-dark rounded-2xl p-5 text-white min-h-[180px]">
										<div className="flex justify-between items-start mb-5">
											<div>
												<p className="text-[11px] opacity-70">{t("landing-parts.doctor-profile.call-dialog.total-balance")}</p>
												<p className="text-2xl font-bold font-montserrat mt-1">
													{card.balance.toLocaleString()} {card.currency}
												</p>
											</div>
											<div className="flex items-center gap-1">
												<span className="text-white font-bold text-lg">+</span>
												<span className="font-bold text-sm">plusmed</span>
											</div>
										</div>
										<p className="text-[12px] opacity-70 mb-2">{card.holderName}</p>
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
										{t("landing-parts.doctor-profile.call-dialog.add-new-card")}
									</p>
								</div>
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
				<div className="p-5 pt-2">
					<Button className="w-full !bg-primary hover:!bg-[#c40f2d] rounded-xl h-12 text-white font-montserrat font-medium text-base">
						<Phone className="w-5 h-5 mr-2" />
						{t("landing-parts.doctor-profile.call-dialog.call-button")}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
