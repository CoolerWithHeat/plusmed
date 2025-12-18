import { X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";
import { SpecialitiesAPI } from "@/services/specialities";
import { useDialogStore } from "../_store/dialog-store";
import { useDoctorStore } from "../_store/doctor-store";
import type { BookingConfirmationDialogProps, BookingStep, ButtonLabels } from "./appointment-dialog.types";
import { DoctorInfoCard } from "./doctor-info-card";
import { SpecialtyCarousel } from "./specialty-carousel";

const { useGetTopSpecialities } = new SpecialitiesAPI();

export default function BookingConfirmationDialog({
	children,
	onConfirm,
}: BookingConfirmationDialogProps) {
	const { t } = useTranslation();

	// Zustand stores
	const { selectedDoctor } = useDoctorStore();
	const { isBookingDialogOpen, setBookingDialogOpen } = useDialogStore();

	// Derived doctor information
	const doctorName = selectedDoctor?.fullName || "Doctor";
	const doctorImage = selectedDoctor?.profileImageUrl || "/placeholder-doctor.png";
	const specializations = selectedDoctor?.speciality || [];
	const experience = selectedDoctor ? `${selectedDoctor.experience} ${t("common.yil")}` : "";
	const rating = selectedDoctor?.rating || 4.5;


	const [currentStep, setCurrentStep] = useState<BookingStep>("select-specialty");
	const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<number | null>(null);
	const [symptomsDescription, setSymptomsDescription] = useState("");
	const [carouselApi, setCarouselApi] = useState<CarouselApi>();

	
	const { data: specialtiesData, isLoading: isLoadingSpecialties } = useGetTopSpecialities({
		platform: ClientFetcherEnum.web,
	});
	const specialties = specialtiesData?.data || [];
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
		} else if (currentStep === "confirm-booking" && selectedSpecialtyId) {
			onConfirm?.({
				specialtyId: selectedSpecialtyId,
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
				<SpecialtyCarousel
					specialties={specialties}
					selectedSpecialtyId={selectedSpecialtyId}
					isLoading={isLoadingSpecialties}
					onSelectSpecialty={setSelectedSpecialtyId}
					setCarouselApi={setCarouselApi}
				/>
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

	const getButtonLabels = (): ButtonLabels => {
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
				<div className="flex justify-end p-3 pb-0">
					<DialogClose className="rounded-full p-1 hover:bg-gray-100 transition-colors">
						<X className="w-5 h-5 text-gray-500" />
					</DialogClose>
				</div>
				<div className="overflow-y-auto max-h-[calc(90vh-80px)]">
					<DoctorInfoCard
						doctorName={doctorName}
						doctorImage={doctorImage}
						specializations={specializations}
						experience={experience}
						rating={rating}
						t={t}
					/>
					{renderStepContent()}
				</div>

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
