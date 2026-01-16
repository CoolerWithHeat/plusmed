import { Card } from "@/components";
import { Skeleton } from "@/components/ui/skeleton";

export const AppointmentCardSkeleton = () => {
  return (
    <Card className="border border-gray-200 rounded-2xl p-4 flex flex-col h-full bg-white">
      <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
        {/* Doctor Image Skeleton */}
        <div className="flex-shrink-0">
          <Skeleton className="w-24 h-24 rounded-lg" />
        </div>

        {/* Doctor Info Skeleton */}
        <div className="flex-1 min-w-0 space-y-2">
          {/* Doctor Name */}
          <Skeleton className="h-6 w-3/4" />
          {/* Time Slot */}
          <Skeleton className="h-4 w-1/2" />
          {/* Status */}
          <Skeleton className="h-4 w-2/5" />
        </div>

        {/* Action Button Skeleton */}
        <div className="flex-shrink-0">
          <Skeleton className="w-14 h-14 rounded-full" />
        </div>
      </div>

      {/* Action Buttons Skeleton */}
      <div className="flex gap-3 mt-4">
        <Skeleton className="flex-1 h-11 rounded-xl" />
        <Skeleton className="flex-1 h-11 rounded-xl" />
      </div>
    </Card>
  );
};
