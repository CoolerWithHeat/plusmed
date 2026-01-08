import { ExpertCardSkeleton } from "@/components/common/experts-card";
import { cn } from "@/lib/utils";

interface ExpertCardLoadingGridProps {
	count?: number;
	className?: string;
}

export function ExpertCardLoadingGrid({
	count = 6,
	className,
}: ExpertCardLoadingGridProps) {
	return (
		<div
			className={cn(
				"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				className,
			)}
		>
			{Array.from({ length: count }).map((_, index) => (
				<ExpertCardSkeleton
					key={index}
					className="border border-[rgba(0, 13, 36, 0.1)]"
				/>
			))}
		</div>
	);
}
