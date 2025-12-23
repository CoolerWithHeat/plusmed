import { useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { AuthModal } from "@/components/auth-require/auth-dialog";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/raiting";
import { cn } from "@/lib/utils";
import { DoctorsAPI } from "@/services/docstors";
// import { useAuthStore } from "@/stores/auth-store";
import { useDoctorStore } from "../_store/doctor-store";
import { ReviewDialog } from "./review-dialog";

const { useFetchDoctorFeedbacks, useSubmitDoctorRating } = new DoctorsAPI();

interface RatingFilter {
	label: string;
	value: string;
	count: number;
	percentage: number;
	rating: number;
}

export function DoctorRating({ className, canBringToDoctorFeedback }: { className?: string, canBringToDoctorFeedback?: boolean }) {
	const { t } = useTranslation();
	const queryClient = useQueryClient();
	// const { auth: { isAuthenticated } } = useAuthStore();

	const { selectedDoctor, selectedRatingFilter, setSelectedRatingFilter } =
		useDoctorStore();
	const [userRating, setUserRating] = useState<number>(4);
	const [showAuthModal, setShowAuthModal] = useState(false);
	const [showReviewModal, setShowReviewModal] = useState(false);
	const [reviewText, setReviewText] = useState("");

	// TODO --- Baxrom
	const { data: feedbacksData, isLoading } = useFetchDoctorFeedbacks({
		doctorId: selectedDoctor?.id || 0,
		page: "0",
		size: "1",
		isPublic: true,
	});

	const { mutate: submitRating, isPending: isSubmitting } =
		useSubmitDoctorRating();

	const filters = useMemo<RatingFilter[]>(() => {
		if (!selectedDoctor) return [];

		const ratingLabels = [
			t("landing-parts.doctor-profile.rating-filter.bad"),
			t("landing-parts.doctor-profile.rating-filter.unsatisfied"),
			t("landing-parts.doctor-profile.rating-filter.average"),
			t("landing-parts.doctor-profile.rating-filter.good"),
			t("landing-parts.doctor-profile.rating-filter.excellent"),
		];

		const totalRatings = selectedDoctor.ratingCount || 0;
		const allRatings = selectedDoctor.allRatingCount || [];

		return [...allRatings]
			.sort((a, b) => b.rating - a.rating)
			.map((ratingData) => ({
				label: ratingLabels[ratingData.rating - 1] || `${ratingData.rating} stars`,
				value: String(ratingData.rating),
				count: ratingData.count,
				percentage: totalRatings > 0 ? (ratingData.count / totalRatings) * 100 : 0,
				rating: ratingData.rating,
			}));
	}, [selectedDoctor, t]);

	const handleFilterChange = (value: string) => {
		const rating = Number(value);
		if (selectedRatingFilter === rating) {
			setSelectedRatingFilter(undefined);
		} else {
			setSelectedRatingFilter(rating);
		}
	};

	const handleRatingSubmit = () => {
		if (!selectedDoctor) return;

		// if (!isAuthenticated) {
		// 	setShowAuthModal(true);
		// 	return;
		// }

		setShowReviewModal(true);
	};

	const handleReviewSubmit = () => {
		if (!selectedDoctor) return;

		submitRating(
			{
				doctorId: selectedDoctor.id,
				rating: userRating,
				comment: reviewText,
			},
			{
				onSuccess: () => {
					toast.success(t("landing-parts.doctor-profile.rating-submitted"));
					queryClient.invalidateQueries({ queryKey: ["doctor-feedbacks"] });
					setShowReviewModal(false);
					setReviewText("");
				},
				onError: () => {
					toast.error(t("landing-parts.doctor-profile.rating-error"));
				},
			},
		);
	};

	if (!selectedDoctor) {
		return null;
	}

	const averageRating = selectedDoctor.rating || 0;
	const totalRatings = selectedDoctor.ratingCount || 0;
	const totalReviews = feedbacksData?.totalElements || 0;

	return (
		<div className={cn("grid grid-cols-1 md:grid-cols-[minmax(auto,200px)_1fr_minmax(auto,360px)] items-start gap-6 md:gap-10 py-6", className)}>
			<div className="flex flex-col justify-start h-full">
				<h3 className="text-lg font-semibold text-foreground mb-4">
					{t("landing-parts.doctor-profile.rating")}
				</h3>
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
										? "fill-danger text-danger"
										: "fill-danger/20 text-danger/20",
								)}
							/>
						))}
					</div>
					<div className="pt-2 space-y-1">
						<p className="text-sm text-muted-foreground">
							{totalReviews}{" "}
							{t("landing-parts.doctor-profile.reviews.title").toLowerCase()}
						</p>
						<p className="text-sm text-muted-foreground">
							{totalRatings} {t("landing-parts.doctor-profile.ratings")}
						</p>
					</div>
				</div>
			</div>

			<div className="flex flex-col h-full">
				<h3 className="text-lg font-semibold text-foreground mb-4">
					{t("landing-parts.doctor-profile.filter-by-ratings")}
				</h3>
				<div className="space-y-2.5">
					{filters.map((filter) => (
						<div key={filter.value} className="flex items-center gap-2">
							<button
								type="button"
								onClick={() => handleFilterChange(filter.value)}
								className="size-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 border-danger"
							>
								{selectedRatingFilter === filter.rating && (
									<div className="size-2.5 rounded-full bg-danger" />
								)}
							</button>
							<span className="text-sm font-medium text-foreground min-w-20">
								{filter.label}
							</span>
							<div className="flex-1 h-2.5 bg-danger/20 rounded-full overflow-hidden">
								<div
									className="h-full bg-danger rounded-full transition-all duration-300"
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

			{
				canBringToDoctorFeedback && (
					<div className="flex flex-col h-full">
						<h3 className="text-lg font-semibold text-foreground mb-4">
							{t("landing-parts.doctor-profile.rate-doctor")}
						</h3>
						<div className="bg-neutral-subtitle rounded-xl p-6 flex flex-col items-center justify-center flex-1 space-y-4">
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
								disabled={isSubmitting}
								className="w-full rounded-xl py-2.5 text-base font-medium bg-danger hover:bg-danger/90 text-white"
								size="lg"
								isLoading={isSubmitting}
							>
								{t("landing-parts.doctor-profile.submit-feedback")}
							</Button>
						</div>
					</div>
				)
			}
			<AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
			<ReviewDialog
				open={showReviewModal}
				onOpenChange={setShowReviewModal}
				rating={userRating}
				reviewText={reviewText}
				onReviewTextChange={setReviewText}
				onSubmit={handleReviewSubmit}
				isSubmitting={isSubmitting}
			/>
		</div>
	);
}
