import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CardIcon from "@/components/icons/card-icon";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { userCards } from "@/mock-data";

export interface UserCard {
	id: string;
	cardNumber: string;
	holderName: string;
	balance: number;
	currency: string;
	type?: string;
}

interface PaymentCardCarouselProps {
	totalCost?: number;
	onTopUp?: () => void;
	carouselApi?: CarouselApi;
	setCarouselApi?: (api: CarouselApi) => void;
	currentSlide?: number;
	onSlideChange?: (index: number) => void;
	cards?: UserCard[];
	className?: string;
}

/**
 * Reusable payment card carousel component
 * Displays user's payment cards with balance and top-up option
 */
export function PaymentCardCarousel({
	totalCost = 0,
	onTopUp,
	carouselApi,
	setCarouselApi,
	currentSlide = 0,
	onSlideChange,
	cards = userCards,
	className,
}: PaymentCardCarouselProps) {
	const navigate = useNavigate();

	return (
		<div className={className}>
			<Carousel
				setApi={setCarouselApi}
				className="w-full"
				opts={{ align: "start" }}
			>
				<CarouselContent className="-ml-2">
					{cards.map((card) => (
						<CarouselItem key={card.id} className="pl-2 basis-full">
							<PaymentCard
								card={card}
								totalCost={totalCost}
								onTopUp={onTopUp}
							/>
						</CarouselItem>
					))}
					<CarouselItem className="pl-2 basis-full">
						<AddNewCardButton
							onClick={() => navigate("/dashboard/credit-cards")}
						/>
					</CarouselItem>
				</CarouselContent>
			</Carousel>

			{/* Pagination Dots */}
			<div className="flex justify-center gap-2 mt-4">
				{[...Array(cards.length + 1)].map((_, index) => (
					<button
						type="button"
						key={index}
						onClick={() => {
							carouselApi?.scrollTo(index);
							onSlideChange?.(index);
						}}
						className={cn(
							"w-2.5 h-2.5 rounded-full transition-all",
							currentSlide === index ? "bg-primary w-5" : "bg-gray-300"
						)}
					/>
				))}
			</div>
		</div>
	);
}

interface PaymentCardProps {
	card: UserCard;
	totalCost?: number;
	onTopUp?: () => void;
}

export function PaymentCard({ card, totalCost = 0, onTopUp }: PaymentCardProps) {
	const { t } = useTranslation();

	return (
		<div className="relative rounded-2xl p-5 text-white min-h-44 overflow-hidden">
			{/* Card Background */}
			<div className="absolute inset-0">
				<CardIcon />
			</div>
			
			{/* Card Content */}
			<div className="relative z-10 h-full flex flex-col">
				<div className="flex justify-between items-start flex-1">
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
					{onTopUp && (
						<Button
							type="button"
							onClick={onTopUp}
							className="!bg-white hover:!bg-white/80 text-gray-900 rounded-lg px-4 py-2 text-sm font-semibold font-montserrat"
						>
							{t("landing-parts.doctor-profile.top-up")}
						</Button>
					)}
				</div>

				<p className="text-sm opacity-80 mt-auto">{card.holderName}</p>
			</div>
		</div>
	);
}

interface AddNewCardButtonProps {
	onClick?: () => void;
}


export function AddNewCardButton({ onClick }: AddNewCardButtonProps) {
	const { t } = useTranslation();

	return (
		<button
			type="button"
			onClick={onClick}
			className="w-full bg-gray-100 rounded-2xl p-5 min-h-44 flex items-center justify-center border-2 border-dashed border-gray-300 hover:bg-gray-200 hover:border-primary transition-all cursor-pointer"
		>
			<p className="text-primary font-medium font-montserrat text-lg">
				{t("landing-parts.doctor-profile.call-dialog.add-new-card")}
			</p>
		</button>
	);
}
