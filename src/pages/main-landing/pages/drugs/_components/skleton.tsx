import { Skeleton } from "@/components";

export function DrugListSkeleton() {
    return (
        <div className="col-span-3 space-y-4">
            <Skeleton className="w-full"/>
        </div>
    );
}

export function DrugDetailSkeleton() {
    return (
        <div className="space-y-6">
            <div className="h-80 w-full bg-gray-300 animate-pulse rounded-md" />
            <div className="space-y-4">
                <div className="h-6 w-1/4 bg-gray-300 animate-pulse rounded-md" />
                <div className="h-4 w-full bg-gray-300 animate-pulse rounded-md" />
                <div className="h-4 w-full bg-gray-300 animate-pulse rounded-md" />
                <div className="h-4 w-3/4 bg-gray-300 animate-pulse rounded-md" />
            </div>
        </div>
    );
}
