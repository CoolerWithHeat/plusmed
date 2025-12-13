import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
	authorName: string;
	rating: number;
	comment: string;
	className?: string;
}

export function ReviewCard({
	authorName,
	rating,
	comment,
	className,
}: ReviewCardProps) {
	return (
		<div
			className={cn("bg-white rounded-2xl p-6 border border-gray-100", className)}
		>
			{/* Header with name and rating */}
			<div className="flex items-center justify-between mb-4">
				<h3 className="text-lg font-bold font-montserrat text-specialist-text">
					{authorName}
				</h3>
				<div className="flex items-center gap-1.5">
					<span className="text-[18px] font-semibold font-montserrat text-specialist-text">
						{rating.toFixed(1)}
					</span>
					<Star className="w-6 h-6 fill-primary text-primary" />
				</div>
			</div>

			{/* Comment text */}
			<p className="text-[16px] font-normal font-montserrat text-specialist-text leading-relaxed">
				{comment}
			</p>
		</div>
	);
}
