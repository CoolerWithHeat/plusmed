import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/raiting";
import { Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface RatingCategory {
	label: string;
	count: number;
	percentage: number;
}

interface DoctorRatingProps {
	rating?: number;
	totalReviews?: number;
	totalRatings?: number;
	categories?: RatingCategory[];
}

const defaultCategories: RatingCategory[] = [
	{ label: "A'lo", count: 15, percentage: 75 },
	{ label: "Yaxshi", count: 5, percentage: 25 },
	{ label: "O'rta", count: 0, percentage: 0 },
	{ label: "Qoniqarsiz", count: 0, percentage: 0 },
	{ label: "Yomon", count: 0, percentage: 0 },
];

export default function DoctorRating({
	rating = 5.0,
	totalReviews = 15,
	totalRatings = 52,
	categories = defaultCategories,
}: DoctorRatingProps) {
	const { t } = useTranslation();
	const [userRating, setUserRating] = useState<number>(0);

	return (
		<div className="container px-4 sm:px-6 md:px-12 py-6">
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
				{/* Rating Summary */}
				<div className="flex flex-col">
					<h3 className="text-[14px] sm:text-[16px] font-semibold font-montserrat text-sp-text mb-4">
						{t("landing-parts.doctor-profile.rating-title", "Reyting")}
					</h3>
					<div className="text-[48px] font-bold font-montserrat text-sp-text leading-none mb-2">
						{rating.toFixed(1)}
					</div>
					<div className="mb-3">
						<Rating
							value={4}
							readOnly
							size={24}
							variant="yellow"
							Icon={<Star />}
						/>
					</div>
					<p className="text-[14px] text-sp-text font-montserrat">
						{totalReviews} {t("landing-parts.doctor-profile.reviews", "sharhlar")}
					</p>
					<p className="text-[14px] text-sp-text font-montserrat">
						{totalRatings} {t("landing-parts.doctor-profile.ratings", "reytinglar")}
					</p>
				</div>

				{/* Rating Breakdown - Filter by ratings */}
				<div className="flex flex-col">
					<h3 className="text-[14px] sm:text-[16px] font-semibold font-montserrat text-sp-text mb-4">
						{t("landing-parts.doctor-profile.filter-by-rating", "Baholar bo'yicha filterlash")}
					</h3>
					<div className="space-y-2">
						{categories.map((category) => (
							<div key={category.label} className="flex items-center gap-3">
								<div className="flex items-center gap-2 min-w-[90px]">
									<div className="w-3.5 h-3.5 rounded-full border-2 border-primary flex-shrink-0" />
									<span className="text-[14px] font-montserrat text-sp-text">
										{category.label}
									</span>
								</div>
								<div className="flex-1 h-2.5 bg-sp-pink rounded-full overflow-hidden">
									<div
										className="h-full bg-primary rounded-full transition-all"
										style={{ width: `${category.percentage}%` }}
									/>
								</div>
								<span className="text-[14px] font-montserrat text-sp-text min-w-[24px] text-right">
									{category.count}
								</span>
							</div>
						))}
					</div>
				</div>

				{/* Rate Doctor - Two cards side by side */}
				<div className="flex flex-col">
					<h3 className="text-[14px] sm:text-[16px] font-semibold font-montserrat text-sp-text mb-4">
						{t("landing-parts.doctor-profile.rate-doctor", "Shifokorga baho bering")}
					</h3>
					<div className="flex gap-4">
						<div className="flex-1 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[120px]">
							<Rating
								value={userRating || 3}
								size={28}
								variant="yellow"
								Icon={<Star />}
								onValueChange={setUserRating}
							/>
							<Button
								className="mt-4 w-full bg-primary hover:bg-sp-primary-hover text-white rounded-xl h-9 font-montserrat font-medium text-[13px]"
							>
								{t("landing-parts.doctor-profile.submit-feedback", "Fikr bildirish")}
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
