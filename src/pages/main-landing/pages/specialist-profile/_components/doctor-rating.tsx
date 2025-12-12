import { Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/raiting";
import { cn } from "@/lib/utils";

interface RatingFilter {
	label: string;
	value: string;
	count: number;
	percentage: number;
}

interface DoctorRatingProps {
	averageRating?: number;
	totalComments?: number;
	totalRatings?: number;
	ratingFilters?: RatingFilter[];
	onFilterChange?: (value: string) => void;
	onRatingSubmit?: (rating: number) => void;
}

const defaultFilters: RatingFilter[] = [
	{ label: "A'lo", value: "excellent", count: 15, percentage: 75 },
	{ label: "Yaxshi", value: "good", count: 5, percentage: 25 },
	{ label: "O'rta", value: "average", count: 0, percentage: 0 },
	{ label: "Qoniqarsiz", value: "unsatisfied", count: 0, percentage: 0 },
	{ label: "Yomon", value: "bad", count: 0, percentage: 0 },
];

export function DoctorRating({
	averageRating = 5.0,
	totalComments = 15,
	totalRatings = 52,
	ratingFilters = defaultFilters,
	onFilterChange,
	onRatingSubmit,
}: DoctorRatingProps) {
	const [selectedFilter, setSelectedFilter] = useState<string>("excellent");
	const [userRating, setUserRating] = useState<number>(4);

	const handleFilterChange = (value: string) => {
		setSelectedFilter(value);
		onFilterChange?.(value);
	};

	const handleRatingSubmit = () => {
		onRatingSubmit?.(userRating);
	};

	return (
		<div className="container grid grid-cols-1 md:grid-cols-[minmax(auto,200px)_1fr_minmax(auto,360px)] items-start gap-6 md:gap-10 py-6">
			{/* Rating Summary Section */}
			<div className="flex flex-col justify-start h-full">
				<h3 className="text-lg font-semibold text-foreground mb-4">Reyting</h3>
				<div className="space-y-2">
					<span className="text-5xl font-semibold text-foreground block">
						{averageRating.toFixed(1)}
					</span>
					<div className="flex items-center gap-0.5">
						{Array.from({ length: 5 }).map((_, index) => (
							<Star
								key={index}
								className={cn(
									"size-5",
									index < Math.floor(averageRating)
										? "fill-transparent text-brand-red"
										: "fill-brand-red/20 text-brand-red/20",
								)}
							/>
						))}
					</div>
					<p className="text-sm text-muted-foreground pt-2">
						{totalComments} sharhlar
						<br />
						{totalRatings} reytinglar
					</p>
				</div>
			</div>

			{/* Filter by Ratings Section */}
			<div className="flex flex-col h-full">
				<h3 className="text-lg font-semibold text-foreground mb-4">
					Baholar bo'yicha filterlash
				</h3>
				<div className="space-y-2.5">
					{ratingFilters.map((filter) => (
						<div key={filter.value} className="flex items-center gap-2">
							<button
								type="button"
								onClick={() => handleFilterChange(filter.value)}
								className="size-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 border-brand-red"
							>
								{selectedFilter === filter.value && (
									<div className="size-2.5 rounded-full bg-brand-red" />
								)}
							</button>
							<span className="text-sm font-medium text-foreground min-w-20">
								{filter.label}
							</span>
							<div className="flex-1 h-2.5 bg-brand-red/20 rounded-full overflow-hidden">
								<div
									className="h-full bg-brand-red rounded-full transition-all duration-300"
									style={{ width: `${filter.percentage}%` }}
								/>
							</div>
							<span className="text-sm text-muted-foreground min-w-6 text-right">
								{filter.count}
							</span>
						</div>
					))}
				</div>
			</div>

			{/* Rate the Doctor Section */}
			<div className="flex flex-col h-full">
				<h3 className="text-lg font-semibold text-foreground mb-4">
					Shifokorga baho bering
				</h3>
				<div className="bg-gray-light rounded-xl p-6 flex flex-col items-center justify-center flex-1 space-y-4">
					<div className="w-full flex justify-between items-center px-4">
						<Rating
							value={userRating}
							onValueChange={setUserRating}
							variant="destructive"
							size={40}
							precision={1}
							className="justify-between w-full gap-0"
						/>
					</div>
					<Button
						onClick={handleRatingSubmit}
						className="w-full rounded-xl py-2.5 text-base font-medium bg-brand-red hover:bg-brand-red/90 text-white"
						size="lg"
					>
						Fikr bildirish
					</Button>
				</div>
			</div>
		</div>
	);
}
