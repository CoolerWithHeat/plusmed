import { useTranslation } from "react-i18next";
import { TopUpDialog } from "@/components/common/transfer-money-modal";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import { CreditCardsAPI } from "@/services/credit-cards";
import type { TariffCard } from "@/services/doctors";
import { PaymentCardCarousel } from "../_shared";
import type { ICard, UserCard } from "../_shared/payment-card-carousel";

const { useGetCardsList } = new CreditCardsAPI();

export interface ConfirmationStepProps {
	consultationPlans?: TariffCard[];
	selectedPlan?: string;
	selectedDuration?: number;
	doctorFee?: number;
	cardsCarouselApi?: CarouselApi | undefined;
	setCardsCarouselApi?: (api: CarouselApi) => void;
	currentCardSlide?: number;
	setCurrentCardSlide?: (index: number) => void;
	isTopUpDialogOpen?: boolean;
	setIsTopUpDialogOpen?: (open: boolean) => void;
	cards?: UserCard[];
	onContinue?: () => void;
	onCancel?: () => void;
	isBooking?: boolean;	
}

export function ConfirmationStep({
	consultationPlans,
	selectedPlan,
	selectedDuration,
	doctorFee,
	cardsCarouselApi,
	setCardsCarouselApi,
	currentCardSlide,
	setCurrentCardSlide,
	isTopUpDialogOpen,
	setIsTopUpDialogOpen,
	onContinue,
	onCancel,
	isBooking,
}: ConfirmationStepProps) {
	const { t } = useTranslation();

	const selectedTariff = consultationPlans?.find(
		(plan) => String(plan.id) === selectedPlan,
	);
	
	const consultationDuration = selectedTariff?.duration || selectedDuration || 0;
	const totalCost =
		selectedTariff?.price && selectedTariff.price > 0
			? selectedTariff.price
			: doctorFee && doctorFee * consultationDuration;

	const { data: cardList } = useGetCardsList();

	// Check if the currently selected card has insufficient funds
	const cards = (cardList?.data as ICard[]) || [];
	const selectedCard = cards[currentCardSlide || 0];
	const hasInsufficientFunds =
		totalCost !== undefined &&
		selectedCard?.balance !== undefined &&
		(selectedCard.balance === 0 || selectedCard.balance < totalCost);

	return (
		<div className="px-5 pb-4">
			{/* Cost Information Banner */}
			<div className="mb-6 p-4 bg-primary dark:bg-primary/90 rounded-xl border border-blue-primary dark:border-primary/50">
				<p className="text-sm text-white font-montserrat leading-relaxed">
					{t("landing-parts.doctor-profile.consultation-cost-message", {
						duration: consultationDuration,
						amount: totalCost?.toLocaleString(),
					})}
				</p>
			</div>

			{/* Card Selection Title */}
			<h4 className="text-base font-semibold font-montserrat text-[#000D24] dark:text-gray-200 mb-4">
				{t("landing-parts.doctor-profile.select-card")}
			</h4>

			{/* Payment Card Carousel */}
			<PaymentCardCarousel
				onTopUp={() => setIsTopUpDialogOpen?.(true)}
				carouselApi={cardsCarouselApi}
				setCarouselApi={setCardsCarouselApi}
				currentSlide={currentCardSlide}
				onSlideChange={setCurrentCardSlide}
				cards={cards}
				totalCost={totalCost}
			/>

			{/* Top Up Dialog */}
			<TopUpDialog
				open={isTopUpDialogOpen || false}
				onSubmit={(values) => console.log(values)}
				onOpenChange={() => setIsTopUpDialogOpen}
			/>

			{/* Action Buttons */}
			<div className="mt-6 flex justify-between">
				<Button
					type="button"
					variant="outline"
					onClick={onCancel}
					disabled={isBooking}
					className="!bg-background hover:!bg-gray-100 dark:hover:!bg-gray-800 border border-primary dark:border-primary/70 rounded-xl h-12 px-6 text-primary dark:text-primary/90 font-montserrat font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{t("common.back")}
				</Button>
				<Button
					type="button"
					onClick={onContinue}
					disabled={isBooking || hasInsufficientFunds}
					className="!bg-primary hover:!bg-[#c40f2d] dark:hover:!bg-primary/90 rounded-xl h-12 px-6 text-white font-montserrat font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{isBooking
						? t("common.loading")
						: t("landing-parts.doctor-profile.book-appointment")}
				</Button>
			</div>
		</div>
	);
}
