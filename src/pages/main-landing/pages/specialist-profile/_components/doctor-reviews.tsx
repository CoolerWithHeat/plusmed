import { ChevronDown, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateLocal } from "@/utils/date-format";
import { useDoctorStore } from "../_store/doctor-store";

const { useFetchDoctorFeedbacks } = new DoctorsAPI();

export function ReviewCardSkeleton() {
	return (
		<Card className="p-5 gap-0 border border-border/50 shadow-none">
			<div className="flex items-center justify-between pb-3">
				<Skeleton className="h-6 w-32" />
				<div className="flex items-center gap-1">
					<Skeleton className="h-5 w-8" />
					<Skeleton className="h-5 w-5 rounded-full" />
				</div>
			</div>
			<div className="border-t border-border/50 pt-3 space-y-2">
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-5/6" />
				<Skeleton className="h-4 w-4/6" />
				<div className="flex justify-end mt-2">
					<Skeleton className="h-3 w-20" />
				</div>
			</div>
		</Card>
	);
}

export function DoctorReviews() {
	const { t } = useTranslation();
	const { selectedDoctor, selectedRatingFilter } = useDoctorStore();
	const [isExpanded, setIsExpanded] = useState(false);

	const { data: feedbacksData, isLoading } = useFetchDoctorFeedbacks({
		doctorId: selectedDoctor?.id || 0,
		page: "0",
		size: isExpanded ? "20" : "10",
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

	return (
		<div className="">
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{
					reviews.length ? (
						reviews.map((review) => (
							<Card
								key={review.id}
								className="p-5 gap-0 border border-border/50 shadow-none"
							>
								<div className="flex items-center justify-between pb-3">
									<h4 className="font-semibold text-lg text-foreground">
										{review.patientName}
									</h4>
									<div className="flex items-center gap-1">
										<span className="text-base text-muted-foreground">
											{review.rating}
										</span>
										<Star className="size-5 fill-destructive text-destructive" />
									</div>
								</div>
								<div className="border-t border-border/50 pt-3">
									<p className="text-sm text-foreground">{review.comment}</p>
									<div className="flex justify-end mt-2">
										<span className="text-xs text-muted-foreground">
											{formatDateLocal(review.createdDate)}
										</span>
									</div>
								</div>
							</Card>
						))
					) : (
						<div className="col-span-1 sm:col-span-2 lg:col-span-4">
							<div className="h-[] p-5 gap-0 border border-border/50 shadow-none flex flex-col items-center justify-center rounded-lg space-y-4">
								{/* <MessageCircleDashed className="text-muted-foreground size-10" /> */}
								<p className="text-muted-foreground">Hech qanday ma'lumot topilmadi.</p>
							</div>
						</div>
					)
				}
			</div>
			{isLoading
				&& Array.from({ length: 8 }).map((_, index) => (
					<ReviewCardSkeleton key={`skeleton-${index}`} />
				))}

			{!isLoading && hasMore && (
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
