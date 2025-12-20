import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ReviewDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	rating: number;
	reviewText: string;
	onReviewTextChange: (text: string) => void;
	onSubmit: () => void;
	isSubmitting: boolean;
}

export function ReviewDialog({
	open,
	onOpenChange,
	rating,
	reviewText,
	onReviewTextChange,
	onSubmit,
	isSubmitting,
}: ReviewDialogProps) {
	const { t } = useTranslation();

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle className="text-xl font-semibold">
						{t("landing-parts.doctor-profile.write-review")}
					</DialogTitle>
				</DialogHeader>
				<div className="space-y-4 py-4">
					<div className="flex justify-center gap-1">
						{Array.from({ length: 5 }).map((_, index) => (
							<Star
								key={index}
								className={cn(
									"size-8",
									index < rating
										? "fill-danger text-danger"
										: "fill-danger/20 text-danger/20",
								)}
							/>
						))}
					</div>
					<Textarea
						placeholder={t("landing-parts.doctor-profile.write-review-placeholder")}
						value={reviewText}
						onChange={(e) => onReviewTextChange(e.target.value)}
						className="min-h-[120px] resize-none"
					/>
					<Button
						onClick={onSubmit}
						disabled={isSubmitting}
						className="w-full rounded-xl py-2.5 text-base font-medium bg-danger hover:bg-danger/90 text-white"
						size="lg"
					>
						{isSubmitting ? "..." : t("landing-parts.doctor-profile.submit-feedback")}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
