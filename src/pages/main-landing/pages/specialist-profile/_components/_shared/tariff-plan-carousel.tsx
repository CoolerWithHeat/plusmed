import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { TariffCard } from "@/services/docstors";

interface TariffPlanCarouselProps {
	plans: TariffCard[];
	isLoading: boolean;
	selectedPlan: string;
	onSelectPlan: (planId: string) => void;
	emptyText?: string;
}

const CAROUSEL_NAV_CLASSES = "w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30 py-5";

/**
 * Reusable tariff plan carousel with loading skeleton
 * Used in appointment-dialog and call-dialog
 */
export function TariffPlanCarousel({
	plans,
	isLoading,
	selectedPlan,
	onSelectPlan,
	emptyText = "No tariff plans available",
}: TariffPlanCarouselProps) {
	const renderSkeleton = () => (
		<>
			{[1, 2, 3].map((index) => (
				<CarouselItem
					key={index}
					className="pl-2 basis-1/3 min-w-0"
				>
					<div className="w-full py-2 px-2 rounded-2xl bg-[#FFE4EA] animate-pulse min-h-14 flex flex-col items-center justify-center gap-2">
						<div className="h-4 w-16 bg-gray-300 rounded" />
						<div className="h-3 w-12 bg-gray-300 rounded" />
						<div className="h-4 w-20 bg-gray-300 rounded" />
					</div>
				</CarouselItem>
			))}
		</>
	);

	const renderEmpty = () => (
		<div className="text-center py-6 text-gray-500 w-full">{emptyText}</div>
	);

	const renderPlans = () => (
		<>
			{plans.map((plan) => (
				<CarouselItem
					key={plan.id}
					className="pl-2 basis-1/3 min-w-0"
				>
					<button
						type="button"
						onClick={() => onSelectPlan(String(plan.id))}
						className={cn(
							"w-full py-2 px-2 rounded-2xl text-center transition-all flex flex-col items-center justify-center min-h-14",
							selectedPlan === String(plan.id)
								? "bg-primary text-white"
								: "bg-[#FFE4EA] text-primary"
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
			))}
		</>
	);

	return (
		<Carousel className="w-full" opts={{ align: "start", slidesToScroll: 1 }}>
			<CarouselPrevious
				iconSize={24}
				variant="customizable"
				className={cn(CAROUSEL_NAV_CLASSES, "left-0 md:-left-4")}
			/>
			<CarouselNext
				iconSize={24}
				variant="customizable"
				className={cn(CAROUSEL_NAV_CLASSES, "right-0 md:-right-2")}
			/>
			<CarouselContent className="-ml-2">
				{isLoading
					? renderSkeleton()
					: plans.length === 0
						? renderEmpty()
						: renderPlans()}
			</CarouselContent>
		</Carousel>
	);
}
