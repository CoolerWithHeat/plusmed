import { RefreshCw, Star, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import CardIcon from "@/components/icons/card-icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES } from "@/constants/locale";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { cn } from "@/lib/utils";
import { consultationPlans, userCards } from "@/mock-data";
import { SpecialitiesAPI } from "@/services/specialities";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";
import { useDialogStore } from "../_store/dialog-store";
import { useDoctorStore } from "../_store/doctor-store";

const { useGetTopSpecialities } = new SpecialitiesAPI();

type AppointmentStep = "select-time" | "select-specialty" | "confirm-booking";

interface AppointmentDialogProps {
	children: React.ReactNode;
	onConfirm?: (data: {
		plan: string;
		date: Date;
		timeSlot: string;
		specialtyId: number;
		symptoms: string;
	}) => void;
}

export default function AppointmentDialog({
	children,
	onConfirm,
}: AppointmentDialogProps) {
	const { t } = useTranslation();

	// Get doctor data from store
	const { selectedDoctor } = useDoctorStore();
	const {
		isAppointmentDialogOpen,
		setAppointmentDialogOpen,
		appointmentDialogDate,
		appointmentDialogTimeSlot,
	} = useDialogStore();

	// Derive doctor info from store
	const doctorName = selectedDoctor?.fullName || "Doctor";
	const doctorImage = selectedDoctor?.profileImageUrl || "/placeholder-doctor.png";
	const specializations = selectedDoctor?.speciality || [];
	const experience = selectedDoctor ? `${selectedDoctor.experience} ${t("common.yil")}` : "";
	const consultationPrice = selectedDoctor ? `1 daq/ ${selectedDoctor.fee} UZS` : "1 daq/ 0 UZS";
	const rating = selectedDoctor?.rating || 4.5;

	// Step state
	const [currentStep, setCurrentStep] = useState<AppointmentStep>("select-time");

	// Step 1: Time selection state
	const [selectedPlan, setSelectedPlan] = useState(consultationPlans[0].id);
	const [selectedAppointmentDate, setSelectedAppointmentDate] = useState<Date | null>(
		appointmentDialogDate || null
	);
	const [appointmentTimeSlot, setAppointmentTimeSlot] = useState<string | null>(
		appointmentDialogTimeSlot || null
	);

	// Duration options in minutes
	const durationOptions = [5, 10, 15, 20, 25, 30];
	const [selectedDuration, setSelectedDuration] = useState<number>(10);

	// Step 2 & 3: Specialty and symptoms state
	const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<number | null>(null);
	const [symptomsDescription, setSymptomsDescription] = useState("");
	
	// Card carousel for confirmation step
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

	// Fetch specialties
	const { data: specialtiesData, isLoading: isLoadingSpecialties } = useGetTopSpecialities({
		platform: ClientFetcherEnum.web,
	});

	const specialties = specialtiesData?.data || [];

	// Reset all state when dialog closes
	const resetState = useCallback(() => {
		setCurrentStep("select-time");
		setSelectedPlan(consultationPlans[0].id);
		setSelectedAppointmentDate(appointmentDialogDate || null);
		setAppointmentTimeSlot(appointmentDialogTimeSlot || null);
		setSelectedSpecialtyId(null);
		setSymptomsDescription("");
		setSelectedDuration(10);
		setCurrentCardSlide(0);
	}, [appointmentDialogDate, appointmentDialogTimeSlot]);

	const handleOpenChange = useCallback(
		(isOpen: boolean) => {
			setAppointmentDialogOpen(isOpen);
			if (!isOpen) {
				resetState();	
			}
		},
		[setAppointmentDialogOpen, resetState]
	);

	// Generate time slots
	const generateTimeSlots = () => {
		const slots = [];
		const now = new Date();
		const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
		const isToday =
			selectedAppointmentDate &&
			selectedAppointmentDate.getDate() === today.getDate() &&
			selectedAppointmentDate.getMonth() === today.getMonth() &&
			selectedAppointmentDate.getFullYear() === today.getFullYear();

		const currentHour = now.getHours();
		const currentMinute = now.getMinutes();

		for (let hour = 0; hour < 24; hour++) {
			for (let minute = 0; minute < 60; minute += 30) {
				if (isToday) {
					if (hour < currentHour || (hour === currentHour && minute <= currentMinute)) {
						continue;
					}
				}

				const startHour = hour.toString().padStart(2, "0");
				const startMinute = minute.toString().padStart(2, "0");
				const endMinute = (minute + 30).toString().padStart(2, "0");
				const endHour = minute === 30 ? (hour + 1).toString().padStart(2, "0") : startHour;
				slots.push(`${startHour}:${startMinute} - ${endHour}:${endMinute}`);
			}
		}
		return slots;
	};

	const timeSlots = generateTimeSlots();

	// Generate available dates
	const generateAvailableDates = () => {
		const dates = [];
		const referenceDate = selectedAppointmentDate || new Date();
		const year = referenceDate.getFullYear();
		const month = referenceDate.getMonth();

		const lastDay = new Date(year, month + 1, 0);
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		for (let day = 1; day <= lastDay.getDate(); day++) {
			const date = new Date(year, month, day);
			if (date >= today) {
				dates.push(date);
			}
		}

		if (dates.length === 0) {
			const nextMonth = month + 1;
			const nextYear = nextMonth > 11 ? year + 1 : year;
			const actualNextMonth = nextMonth > 11 ? 0 : nextMonth;
			const nextMonthLastDay = new Date(nextYear, actualNextMonth + 1, 0);

			for (let day = 1; day <= nextMonthLastDay.getDate(); day++) {
				dates.push(new Date(nextYear, actualNextMonth, day));
			}
		}

		return dates;
	};

	const availableDates = generateAvailableDates();

	const getMonthShort = (date: Date) => {
		const months = [
			"Yan", "Fev", "Mar", "Apr", "May", "Iyun",
			"Iyul", "Avg", "Sen", "Okt", "Noy", "Dek",
		];
		return months[date.getMonth()];
	};

	const getDayShort = (date: Date) => {
		const days = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"];
		return days[date.getDay()];
	};

	const isSameDay = (date1: Date | null, date2: Date) => {
		if (!date1) return false;
		return (
			date1.getDate() === date2.getDate() &&
			date1.getMonth() === date2.getMonth() &&
			date1.getFullYear() === date2.getFullYear()
		);
	};

	// Navigation handlers
	const handleCancel = useCallback(() => {
		switch (currentStep) {
			case "select-time":
				handleOpenChange(false);
				break;
			case "select-specialty":
				setCurrentStep("select-time");
				break;
			case "confirm-booking":
				setCurrentStep("select-specialty");
				break;
		}
	}, [currentStep, handleOpenChange]);

	const handleContinue = useCallback(() => {
		switch (currentStep) {
			case "select-time":
				if (selectedAppointmentDate && appointmentTimeSlot) {
					setCurrentStep("select-specialty");
				}
				break;
			case "select-specialty":
				if (selectedSpecialtyId) {
					setCurrentStep("confirm-booking");
				}
				break;
			case "confirm-booking":
				if (selectedAppointmentDate && appointmentTimeSlot && selectedSpecialtyId) {
					onConfirm?.({
						plan: selectedPlan,
						date: selectedAppointmentDate,
						timeSlot: appointmentTimeSlot,
						specialtyId: selectedSpecialtyId,
						symptoms: symptomsDescription,
					});
					handleOpenChange(false);
				}
				break;
		}
	}, [
		currentStep,
		selectedAppointmentDate,
		appointmentTimeSlot,
		selectedSpecialtyId,
		selectedPlan,
		symptomsDescription,
		onConfirm,
		handleOpenChange,
	]);

	// Check if next button should be disabled
	const isNextDisabled = () => {
		switch (currentStep) {
			case "select-time":
				return !selectedAppointmentDate || !appointmentTimeSlot;
			case "select-specialty":
				return !selectedSpecialtyId;
			case "confirm-booking":
				return false;
			default:
				return true;
		}
	};

	// Get button labels based on current step
	const getButtonLabels = () => {
		switch (currentStep) {
			case "select-time":
				return {
					cancel: t("common.cancel"),
					next: t("common.continue"),
				};
			case "select-specialty":
				return {
					cancel: t("common.back"),
					next: t("common.continue"),
				};
			case "confirm-booking":
				return {
					cancel: t("common.back"),
					next: t("common.confirm"),
				};
			default:
				return {
					cancel: t("common.cancel"),
					next: t("common.continue"),
				};
		}
	};

	const buttonLabels = getButtonLabels();

	// Render doctor info (shown in all steps)
	const renderDoctorInfo = () => (
		<div className="px-5 pb-4">
			<div className="flex gap-4">
				<img
					src={doctorImage}
					alt={doctorName}
					className="w-[100px] h-[120px] rounded-xl object-cover"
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
	);

	// Step 1: Time selection content
	const renderTimeSelectionStep = () => (
		<>
			{/* Language and Price */}
			<div className="px-5 pb-4">
				<p className="text-sm text-gray-500 font-montserrat mb-3">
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

			{/* Consultation Plans */}
			<div className="px-5 pb-6 overflow-hidden">
				<Carousel className="w-full" opts={{ align: "start", slidesToScroll: 1 }}>
					<CarouselPrevious
						iconSize={24}
						variant="customizable"
						className="left-0 md:-left-4 w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30 py-5"
					/>
					<CarouselNext
						iconSize={24}
						variant="customizable"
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
											: "bg-[#FFE4EA] text-primary"
									)}
								>
									<p className="font-bold font-montserrat text-sm">{plan.label}</p>
									<p className="text-xs font-montserrat opacity-80 mt-1">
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

			{/* Date Selection */}
			<div className="px-5 pb-4 overflow-hidden">
				<Carousel className="w-full" opts={{ align: "start", slidesToScroll: 1 }}>
					<CarouselPrevious
						iconSize={20}
						variant="customizable"
						className="left-0 md:-left-4 w-8 h-8 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30"
					/>
					<CarouselNext
						iconSize={20}
						variant="customizable"
						className="right-0 w-8 h-8 p-0 md:-right-2 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none z-30 rounded-full"
					/>
					<CarouselContent className="-ml-2">
						{availableDates.map((date) => {
							const isSelected = isSameDay(selectedAppointmentDate, date);
							return (
								<CarouselItem key={date.toISOString()} className="pl-2 basis-1/5 min-w-0">
									<button
										type="button"
										onClick={() => {
											setSelectedAppointmentDate(date);
											setAppointmentTimeSlot(null);
										}}
										className={cn(
											"w-full py-2 px-1 rounded-2xl text-center transition-all",
											isSelected
												? "bg-primary text-white"
												: "bg-gray-100 text-gray-500 hover:bg-gray-200"
										)}
									>
										<p className="text-xs font-medium font-montserrat">
											{getMonthShort(date)}
										</p>
										<p className="text-xl font-bold font-montserrat">
											{date.getDate()}
										</p>
										<p className="text-xs font-montserrat">{getDayShort(date)}</p>
									</button>
								</CarouselItem>
							);
						})}
					</CarouselContent>
				</Carousel>
			</div>

			{/* Time Slots */}
			<div className="px-5 pb-4">
				<div className="grid grid-cols-3 gap-2 max-h-[200px] overflow-y-auto">
					{timeSlots.map((slot) => (
						<button
							key={slot}
							type="button"
							onClick={() => setAppointmentTimeSlot(slot)}
							className={cn(
								"py-3 px-2 rounded-xl text-center transition-all border-1 font-montserrat text-sm font-medium",
								appointmentTimeSlot === slot
									? "bg-primary text-white border-primary"
									: "bg-white text-[#000D24] border-primary hover:bg-primary/5"
							)}
						>
							{slot}
						</button>
					))}
				</div>
			</div>
		</>
	);

	// Step 2: Specialty selection content
	const renderSpecialtySelectionStep = () => (
		<>
			{/* Specialty Carousel */}
			<div className="px-5 pb-4">
				<h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-3">
					{t("landing-parts.doctor-profile.select-specialty")}
				</h4>
				<div className="relative">
					{isLoadingSpecialties ? (
						<div className="flex gap-2 overflow-hidden">
							{[...Array(6)].map((_, idx) => (
								<div
									key={idx}
									className="w-[120px] h-[140px] rounded-3xl bg-gray-200 animate-pulse"
								/>
							))}
						</div>
					) : (
						<Carousel
							className="w-full"
							opts={{
								align: "start",
								loop: true,
								slidesToScroll: "auto",
							}}
						>
							<CarouselPrevious
								iconSize={20}
								variant="customizable"
								className="left-0 md:-left-4 w-8 h-8 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30"
							/>
							<CarouselNext
								iconSize={20}
								variant="customizable"
								className="right-0 w-8 h-8 p-0 md:-right-2 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none z-30 rounded-full"
							/>
							<CarouselContent className="-ml-2">
								{specialties.map((specialty) => (
									<CarouselItem key={specialty.id} className="pl-2 basis-auto">
										<button
											type="button"
											onClick={() => setSelectedSpecialtyId(specialty.id)}
											className="w-full"
										>
											<Card
												className={cn(
													"w-[120px] h-[140px] rounded-3xl border transition-all duration-300 cursor-pointer py-4",
													selectedSpecialtyId === specialty.id
														? "border-primary bg-primary/5 shadow-md"
														: "border-gray-100 hover:drop-shadow-[0_1px_9px_hsla(0,0%,0%,0.05)] bg-background"
												)}
											>
												<CardContent className="flex flex-col items-center justify-center h-full">
													<div className="w-16 h-16 flex items-center justify-center rounded-full transition-colors duration-300">
														<img
															src={getIconForSpecialtyCode(specialty.code)}
															alt={specialty.name}
															className="w-10 h-10 object-contain"
															loading="lazy"
														/>
													</div>
													<p
														title={specialty.name}
														className="text-center w-full line-clamp-2 text-sm text-text-saturation leading-tight transition-colors duration-300 font-medium font-montserrat mt-1"
													>
														{specialty.name}
													</p>
												</CardContent>
											</Card>
										</button>
									</CarouselItem>
								))}
							</CarouselContent>
						</Carousel>
					)}
				</div>
			</div>

			{/* Symptoms Description TextArea */}
			<div className="px-5 pb-4">
				<h4 className="text-base font-semibold font-montserrat text-[#000D24] mb-3">
					{t("landing-parts.doctor-profile.symptoms-description")}
				</h4>
				<Textarea
					placeholder={t("landing-parts.doctor-profile.symptoms-placeholder")}
					value={symptomsDescription}
					onChange={(e) => setSymptomsDescription(e.target.value)}
					className="min-h-[120px] resize-none"
				/>
			</div>

			{/* Consultation Duration Buttons */}
			<div className="px-5 pb-6">
				<div className="grid grid-cols-4 gap-2">
					{durationOptions.map((duration) => (
						<button
							key={duration}
							type="button"
							onClick={() => setSelectedDuration(duration)}
							className={cn(
								"py-2 px-2 rounded-2xl text-center transition-all border-2 font-montserrat text-sm font-medium",
								selectedDuration === duration
									? "bg-primary text-white border-primary"
									: "bg-white text-black border-gray-200 hover:bg-[#06D6A0]/5"
							)}
						>
							{duration} minut
						</button>
					))}
				</div>
			</div>
		</>
	);

	// Step 3: Confirmation content
	const renderConfirmationStep = () => (
		<div className="px-5 pb-4">
			{/* Card Carousel */}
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
										</div>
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
						<div className="bg-gray-100 rounded-2xl p-5 min-h-44 flex items-center justify-center border-2 border-dashed border-gray-300">
							<p className="text-primary font-medium font-montserrat text-lg">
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

			{/* Buttons */}
			<div className="mt-6 flex flex-col gap-3">
				<Button
					type="button"
					onClick={handleContinue}
					className="w-full !bg-primary hover:!bg-[#c40f2d] rounded-xl h-12 text-white font-montserrat font-semibold text-base"
				>
					Ko'rikka yozilish
				</Button>
				<Button
					type="button"
					variant="outline"
					onClick={handleCancel}
					className="w-full !bg-white hover:!bg-gray-100 border border-primary rounded-xl h-12 text-primary font-montserrat font-semibold text-base"
				>
					Orqaga
				</Button>
			</div>
		</div>
	);

	// Render step content based on current step
	const renderStepContent = () => {
		switch (currentStep) {
			case "select-time":
				return renderTimeSelectionStep();
			case "select-specialty":
				return renderSpecialtySelectionStep();
			case "confirm-booking":
				return renderConfirmationStep();
			default:
				return null;
		}
	};

	return (
		<Dialog open={isAppointmentDialogOpen} onOpenChange={handleOpenChange}>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent
				showCloseButton={false}
				className="sm:max-w-[460px] p-0 gap-0 rounded-2xl overflow-hidden"
			>
				{/* Header with close button */}
				<div className="flex justify-end p-3 pb-0">
					<DialogClose className="rounded-full p-1 hover:bg-gray-100 transition-colors">
						<X className="w-5 h-5 text-gray-500" />
					</DialogClose>
				</div>

				<div className="overflow-y-auto">
					{renderDoctorInfo()}

					{/* Step Content */}
					{renderStepContent()}
				</div>

				{/* Action Buttons - Only show for steps 1 and 2 */}
				{currentStep !== "confirm-booking" && (
					<div className="p-5 pt-2 flex items-center justify-between border-t">
						<Button
							type="button"
							variant="outline"
							onClick={handleCancel}
							className="!bg-white hover:!bg-gray-100 border border-primary rounded-xl h-10 text-primary font-montserrat font-medium text-base"
						>
							{buttonLabels.cancel}
						</Button>
						<Button
							type="button"
							onClick={handleContinue}
							disabled={isNextDisabled()}
							className="!bg-primary hover:!bg-[#c40f2d] disabled:!bg-gray-300 disabled:cursor-not-allowed rounded-xl h-10 text-white font-montserrat font-medium text-base"
						>
							{buttonLabels.next}
						</Button>
					</div>
				)}
			</DialogContent>
		</Dialog>
	);
}
