import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components";

export function PharmacyCardSkeleton() {
	return (
		<div className="relative w-full px-4 py-4 border rounded-2xl space-y-2">
			<Skeleton className="h-5 w-3/4" />

			<Separator className="bg-gray-200" />

			<div className="space-y-1.5">
				<div className="flex flex-row gap-7">
					<Skeleton className="h-4 w-16" />
					<Skeleton className="h-4 w-40" />
				</div>

				<div className="flex flex-row gap-4">
					<Skeleton className="h-4 w-20" />
					<Skeleton className="h-4 w-32" />
				</div>
			</div>
		</div>
	);
}
