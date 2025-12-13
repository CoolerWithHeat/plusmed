import { ChevronDown, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";

interface Review {
	id: string;
	name: string;
	rating: number;
	comment: string;
}

interface DoctorReviewsProps {
	reviews: Review[];
	initialDisplayCount?: number;
}

export function DoctorReviews({
	reviews,
	initialDisplayCount = 8,
}: DoctorReviewsProps) {
	const { t } = useTranslation();
	const [isExpanded, setIsExpanded] = useState(false);

	const displayedReviews = isExpanded
		? reviews
		: reviews.slice(0, initialDisplayCount);
	const hasMore = reviews.length > initialDisplayCount;

	const handleToggle = () => {
		setIsExpanded(!isExpanded);
	};

	return (
		<div className="container py-6">
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{displayedReviews.map((review) => (
					<Card
						key={review.id}
						className="p-5 gap-0 border border-border/50 shadow-none"
					>
						<div className="flex items-center justify-between pb-3">
							<h4 className="font-semibold text-lg text-foreground">{review.name}</h4>
							<div className="flex items-center gap-1">
								<span className="text-base text-muted-foreground">{review.rating}</span>
								<Star className="size-5 fill-destructive text-destructive" />
							</div>
						</div>
						<div className="border-t border-border/50 pt-3">
							<p className="text-sm text-foreground">{review.comment}</p>
						</div>
					</Card>
				))}
			</div>

			{hasMore && (
				<div className="flex justify-center mt-8">
					<button
						type="button"
						onClick={handleToggle}
						className="flex items-center gap-1 font-montserrat text-foreground font-semibold text-lg hover:text-foreground/80 transition-colors"
					>
						<span>
							{isExpanded
								? t("landing-parts.doctor-profile.reviews.show-less")
								: t("landing-parts.doctor-profile.reviews.show-more")}
						</span>
						<ChevronDown
							className={`size-5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
						/>
					</button>
				</div>
			)}
		</div>
	);
}
