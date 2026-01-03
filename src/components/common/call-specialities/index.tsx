import outgoingCallRingtone from "@/assets/ringtones/outgoing-call.mp3";
import { useQueryClient } from "@tanstack/react-query";
import { Phone, Star, X } from "lucide-react";
import type { Dispatch, MouseEvent, SetStateAction } from "react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LANGUAGES } from "../../../constants/locale";
import { CallTypes, DOCTOR_TO_DOCTOR } from "../../../enums/call-types";
import { useStompSocket } from "../../../hooks/socket/use-general-socket";
import { cn } from "../../../lib/utils";
import {
	AddNewCardButton,
	PaymentCard,
} from "../../../pages/main-landing/pages/specialist-profile/_components/_shared";
import {
	type CreditCard,
	CreditCardsAPI,
} from "../../../services/credit-cards";
import { useAuthStore } from "../../../stores/auth-store";
import type { DoctorAvailabilityResponse } from "../../../types/_authenticated/call";
import type { Doctor } from "../../../types/doctor";
import { Button } from "../../ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "../../ui/carousel";
import { Dialog, DialogClose, DialogContent } from "../../ui/dialog";
import CallPopup from "../call-popup";

interface Props {
	readonly specialties: Partial<Doctor>;
	readonly dialogValues: {
		open: boolean;
		setOpen: Dispatch<SetStateAction<boolean>>;
	};
}

export default function CallSpecialties({ specialties, dialogValues }: Props) {
	const { t } = useTranslation();
	const creditCardsApi = new CreditCardsAPI();
	const { data: cardsResponse, isLoading } = creditCardsApi.useGetCardsList();
	const cards = cardsResponse?.data || [];
	const [showCallPopup, setShowCallPopup] = useState(false);
	const [audio] = useState(new Audio(outgoingCallRingtone));
	const [topUpDialogOpen, setIsTopUpDialogOpen] = useState<boolean>(false);
	const [carouselApi, setCarouselApi] = useState<CarouselApi>();
	const [currentCardSlide, setCurrentCardSlide] = useState(0);
	const [readyStatus, setReadyStatus] = useState(false);
	const { client } = useStompSocket();
	const [card, setCard] = useState<CreditCard | null>(null);
	const {
		auth: { user },
	} = useAuthStore();

	const navigate = useNavigate();

	const queryClient = useQueryClient();

	const doctorLanguages = LANGUAGES.filter((lang) =>
		specialties?.consultationLanguages?.some((docLang) =>
			lang.value.toLowerCase().startsWith(docLang.toLowerCase()),
		),
	);

	const handleDoctorAvailability = (response: DoctorAvailabilityResponse) => {
		if (!response || !response.readyToCall) {
			setReadyStatus(false);
			return;
		}

		if (
			response.readyToCall &&
			response.scheduleCall &&
			response?.appointmentId
		) {
			const content = JSON.stringify({
				action: CallTypes.startCall,
				appointmentId: response.appointmentId,
			});

			setReadyStatus(true);
			client?.publish({
				destination: "/encounter",
				body: content,
			});
		}

		if (response.readyToCall && !response.scheduleCall) {
			setReadyStatus(true);
		}
	};

	const rating = specialties?.rating || 4.5;

	const doctorImage = specialties?.profileImageUrl || "/placeholder-doctor.png";

	const specializations = specialties?.speciality || [];

	const experience = specialties
		? `${specialties.experience} ${t("common.year")}`
		: "";

	const consultationPrice = specialties
		? `1 ${t(
				"landing-parts.doctor-profile.minute",
			)} / ${specialties?.fee?.toLocaleString()} UZS`
		: `1 ${t("landing-parts.doctor-profile.minute")} / 0 UZS`;

	const handleCallClick = () => {
		setShowCallPopup(true);
		dialogValues.setOpen(false); // Close the specialties dialog
	};

	function onStartCall() {
		const content = JSON.stringify({
			action: CallTypes.startCall,
			patientId: Number.parseInt(`${user?.id}`),
			doctorId: specialties.id as number,
			cardId: card?.id,
			instantWithdrawal: readyStatus,
			type: DOCTOR_TO_DOCTOR,
		});

		client?.publish({
			destination: "/instantencounter",
			body: content,
		});

		audio.play();
		audio.loop = true;
	}

	useEffect(() => {
		return () => {
			audio.pause();
			queryClient.removeQueries({
				exact: true,
				queryKey: ["isReadyToCall"],
			});
		};
	}, []);

	useEffect(() => {
		if (!user || !user.role) {
			return;
		}

		const path = `/topic/${user.role.toLocaleLowerCase()}-${user.id}`;

		const subscription = client?.subscribe(path, (message) => {
			const response = JSON.parse(message.body);

			if (
				response.action === CallTypes.declineCall ||
				response.action === CallTypes.acceptedCall
			) {
				dialogValues.setOpen(false);
			}
		});

		return () => {
			subscription?.unsubscribe();
		};
	}, [client, user]);

	function onTopUp(e: MouseEvent<HTMLButtonElement, MouseEvent>) {
		e.stopPropagation();
		e.preventDefault();
		setIsTopUpDialogOpen(true);
	}

	return (
		<>
			<Dialog onOpenChange={dialogValues.setOpen} open={dialogValues.open}>
				<DialogContent
					showCloseButton={false}
					className="sm:max-w-[400px] p-0 gap-0 rounded-3xl overflow-hidden border-none shadow-xl"
				>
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
								alt={specialties?.fullName}
								className="w-20 h-25 rounded-xl object-cover flex-shrink-0 shadow-sm"
							/>
							<div className="flex-1 min-w-0">
								<div className="flex items-start justify-between gap-2 mb-2">
									<h3 className="font-bold font-montserrat text-base dark:text-gray-300 text-[#000D24] leading-tight text-wrap">
										{specialties?.fullName}
									</h3>
									<div className="flex items-center gap-0.5 bg-danger/10 px-2 py-0.5 rounded-full flex-shrink-0">
										<span className="text-xs font-semibold text-danger">{rating}</span>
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

					<Carousel
						setApi={setCarouselApi}
						className="w-full"
						opts={{ align: "start" }}
					>
						<CarouselContent className="-ml-2 h-[200px]">
							{cards.map((card) => (
								<CarouselItem key={card.id} className="pl-2">
									<PaymentCard
										card={{
											...card,
											defaultCard: 0,
											removed: 0,
										}}
									/>
								</CarouselItem>
							))}
							<CarouselItem className="pl-2">
								<AddNewCardButton onClick={() => navigate("/dashboard/credit-cards")} />
							</CarouselItem>
						</CarouselContent>
					</Carousel>

					<div className="flex justify-center gap-2">
						{[...Array(cards.length + 1)].map((_, index) => (
							<button
								type="button"
								key={index}
								onClick={() => {
									carouselApi?.scrollTo(index);
									setCurrentCardSlide(index);
								}}
								className={cn(
									"w-2.5 h-2.5 rounded-full transition-all",
									currentCardSlide === index
										? "bg-primary w-5"
										: "bg-gray-300 dark:bg-gray-600",
								)}
							/>
						))}
					</div>

					<div className="p-4">
						<Button
							onClick={handleCallClick}
							className="w-full !bg-primary hover:!bg-primary dark:hover:!bg-primary/90 active:!bg-primary rounded-xl h-11 text-white font-montserrat font-semibold text-sm transition-all duration-200"
						>
							<Phone className="w-4 h-4 mr-2 text-white fill-white" />
							{t("landing-parts.doctor-profile.call-dialog.call-button")}
						</Button>
					</div>
				</DialogContent>
			</Dialog>

			{/* CallPopup Modal */}
			{showCallPopup && specialties && (
				<CallPopup
					doctorInfo={specialties as Doctor}
					onClose={() => setShowCallPopup(false)}
					onStartCall={() => onStartCall()}
				/>
			)}
		</>
	);
}
