import { ChevronDown, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { useDoctorStore } from "../_store/doctor-store";
import { DoctorsAPI } from "@/services/docstors";
import { paiginationLimit } from "@/constants/pagination";

const { useFetchDoctorFeedbacks } = new DoctorsAPI();

export function DoctorReviews() {
	const { t } = useTranslation();
	const { selectedDoctor, selectedRatingFilter } = useDoctorStore();
	const [isExpanded, setIsExpanded] = useState(false);

	const { data: feedbacksData, isLoading } = useFetchDoctorFeedbacks({
		doctorId: selectedDoctor?.id || 0,
		page: 0,
		size: isExpanded ? Number(paiginationLimit.pageSize) : 8,
		isPublic: true,
		rating: selectedRatingFilter,
	});

	const reviews = feedbacksData?.feedbacks || [];
	const totalReviews = feedbacksData?.totalElements || 0;
	const hasMore = totalReviews > 8;

	if (!selectedDoctor) return null;

	const handleToggle = () => {
		setIsExpanded(!isExpanded);
	};

	if (isLoading) {
		return (
			<div className="container py-6">
				<p className="text-center text-muted-foreground">Loading reviews...</p>
			</div>
		);
	}

	return (
		<div className="container py-6">
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{reviews.map((review) => (
					<Card
						key={review.id}
						className="p-5 gap-0 border border-border/50 shadow-none"
					>
						<div className="flex items-center justify-between pb-3">
							<h4 className="font-semibold text-lg text-foreground">{review.patientName}</h4>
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

			{hasMore && !isExpanded && (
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
