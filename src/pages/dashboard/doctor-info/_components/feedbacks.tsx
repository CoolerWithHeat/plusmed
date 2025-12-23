import { Card } from "@/components";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { ReviewCardSkeleton } from "@/pages/main-landing/pages/specialist-profile/_components/doctor-reviews";
import { useDoctorStore } from "@/pages/main-landing/pages/specialist-profile/_store/doctor-store";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateLocal } from "@/utils/date-format";
import { Star } from "lucide-react";

const { useFetchDoctorFeedbacks } = new DoctorsAPI()

export const DoctorFeedbacks = ({ className }: { className?: string }) => {
    const { selectedDoctor, selectedRatingFilter } = useDoctorStore()
   

    const { page, take } = usePagination()

    const { data: feedbacksData, isLoading } = useFetchDoctorFeedbacks({
		doctorId: selectedDoctor?.id || 0,
		page: page || initialPaginationParams.page,
		size: take || '8',
		isPublic: true,
		rating: selectedRatingFilter,
	});

    const reviews = feedbacksData?.feedbacks || [];
	const totalReviews = feedbacksData?.totalElements || 0;

    return (
        <div className={className}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{isLoading
					? Array.from({ length: 8 }).map((_, index) => (
						<ReviewCardSkeleton key={`skeleton-${index}`} />
					))
					: reviews.map((review) => (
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
					))}
			</div>
            <RatePagination total={totalReviews} dataPerPage={["4", "8", "12"]}/>
        </div>
    )
}
