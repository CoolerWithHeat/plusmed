import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Review {
	id: string;
	name: string;
	rating: number;
	comment: string;
}

interface DoctorReviewsProps {
	reviews: Review[];
}

export function DoctorReviews({ reviews }: DoctorReviewsProps) {
	return (
		<div className="container py-6">
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{reviews.map((review) => (
					<Card
						key={review.id}
						className="p-5 gap-0 border border-border/50 shadow-none"
					>
						<div className="flex items-center justify-between pb-3">
							<h4 className="font-semibold text-lg text-foreground">{review.name}</h4>
							<div className="flex items-center gap-1">
								<span className="text-base text-muted-foreground">
									{review.rating}
								</span>
								<Star className="size-5 fill-destructive text-destructive" />
							</div>
						</div>
						<div className="border-t border-border/50 pt-3">
							<p className="text-sm text-foreground">{review.comment}</p>
						</div>
					</Card>
				))}
			</div>
		</div>
	);
}
