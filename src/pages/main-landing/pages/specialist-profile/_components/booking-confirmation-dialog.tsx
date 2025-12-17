import { Star, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { cn } from "@/lib/utils";
import { SpecialitiesAPI } from "@/services/specialities";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";
import { useDialogStore } from "../_store/dialog-store";
import { useDoctorStore } from "../_store/doctor-store";

const { useGetTopSpecialities } = new SpecialitiesAPI();

type BookingStep = "select-specialty" | "confirm-booking";

interface BookingConfirmationDialogProps {
	children: React.ReactNode;
	onConfirm?: (data: { specialtyId: number; symptoms: string }) => void;
}

export default function BookingConfirmationDialog({
	children,
	onConfirm,
}: BookingConfirmationDialogProps) {
	const { t } = useTranslation();

	// Get doctor data from store
	const { selectedDoctor } = useDoctorStore();
	const { isBookingDialogOpen, setBookingDialogOpen } = useDialogStore();

	// Derive doctor info from store
	const doctorName = selectedDoctor?.fullName || "Doctor";
	const doctorImage = selectedDoctor?.profileImageUrl || "/placeholder-doctor.png";
	const specializations = selectedDoctor?.speciality || [];
	const experience = selectedDoctor ? `${selectedDoctor.experience} ${t("common.yil")}` : "";
	const rating = selectedDoctor?.rating || 4.5;

	const [currentStep, setCurrentStep] = useState<BookingStep>("select-specialty");
	const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<number | null>(null);
	const [symptomsDescription, setSymptomsDescription] = useState("");
	const [carouselApi, setCarouselApi] = useState<CarouselApi>();

	const { data, isLoading: isLoadingSpecialties } = useGetTopSpecialities({
		platform: ClientFetcherEnum.web,
	});

	const specialties = data?.data || [];
	const selectedSpecialty = specialties.find((s) => s.id === selectedSpecialtyId);

	const resetState = useCallback(() => {
		setCurrentStep("select-specialty");
		setSelectedSpecialtyId(null);
		setSymptomsDescription("");
	}, []);

	const handleOpenChange = useCallback(
		(isOpen: boolean) => {
			setBookingDialogOpen(isOpen);
			if (!isOpen) {
				resetState();
			}
		},
		[setBookingDialogOpen, resetState]
	);

	useEffect(() => {
		if (!carouselApi) return;

		const onSelect = () => {
			// Handle carousel selection if needed
		};

		carouselApi.on("select", onSelect);
		return () => {
			carouselApi.off("select", onSelect);
		};
	}, [carouselApi]);

	const handleCancel = useCallback(() => {
		if (currentStep === "confirm-booking") {
			setCurrentStep("select-specialty");
		} else {
			handleOpenChange(false);
		}
	}, [currentStep, handleOpenChange]);

	const handleContinue = useCallback(() => {
		if (currentStep === "select-specialty" && selectedSpecialtyId) {
			setCurrentStep("confirm-booking");
		} else if (currentStep === "confirm-booking") {
			onConfirm?.({
				specialtyId: selectedSpecialtyId!,
				symptoms: symptomsDescription,
			});
			handleOpenChange(false);
		}
	}, [currentStep, selectedSpecialtyId, symptomsDescription, onConfirm, handleOpenChange]);

	const isNextDisabled = currentStep === "select-specialty" && !selectedSpecialtyId;

	const renderSelectSpecialtyStep = () => (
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
						setApi={setCarouselApi}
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
													? "border-primary bg-primary/5"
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
	);

	const renderConfirmBookingStep = () => (
		<div className="px-5 pb-4 space-y-4">
			{selectedSpecialty && (
				<div className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl border border-primary/20">
					<img
						src={getIconForSpecialtyCode(selectedSpecialty.code)}
						alt={selectedSpecialty.name}
						className="w-8 h-8 object-contain"
					/>
					<div>
						<p className="text-sm font-medium text-[#000D24]">
							{t("landing-parts.doctor-profile.selected-specialty")}
						</p>
						<p className="text-base font-semibold text-primary">
							{selectedSpecialty.name}
						</p>
					</div>
				</div>
			)}

			<div>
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
		</div>
	);

	const renderStepContent = () => {
		switch (currentStep) {
			case "select-specialty":
				return renderSelectSpecialtyStep();
			case "confirm-booking":
				return renderConfirmBookingStep();
			default:
				return null;
		}
	};

	const getButtonLabels = () => {
		switch (currentStep) {
			case "select-specialty":
				return {
					cancel: t("common.cancel"),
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

	return (
		<Dialog open={isBookingDialogOpen} onOpenChange={handleOpenChange}>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent
				showCloseButton={false}
				className="sm:max-w-[460px] p-0 gap-0 rounded-2xl overflow-hidden max-h-[90vh]"
			>
				{/* Header with close button */}
				<div className="flex justify-end p-3 pb-0">
					<DialogClose className="rounded-full p-1 hover:bg-gray-100 transition-colors">
						<X className="w-5 h-5 text-gray-500" />
					</DialogClose>
				</div>

				<div className="overflow-y-auto max-h-[calc(90vh-80px)]">
					{/* Doctor Info */}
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
										<span className="text-[#000D24]">
											{specializations.join(", ")}
										</span>
									</p>
									<p className="text-xs mt-2 text-text-secondary font-montserrat font-semibold">
										{t("landing-parts.doctor-profile.experience")}{" "}
										<span className="text-[#000D24]">{experience}</span>
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Step Content */}
					{renderStepContent()}
				</div>

				{/* Action Buttons */}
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
						disabled={isNextDisabled}
						className="!bg-primary hover:!bg-[#c40f2d] disabled:!bg-primary/50 rounded-xl h-10 text-white font-montserrat font-medium text-base"
					>
						{buttonLabels.next}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
