import { Skeleton } from "../../../../components";

export function ChatAreaSkeleton() {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header skeleton */}
      <div className="flex items-center gap-3 p-4 bg-card border-b border-border shrink-0">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>

      {/* Messages skeletons */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[70%] ${i % 2 === 0 ? "" : "flex flex-col items-end"}`}
            >
              <Skeleton className="h-20 w-48 mb-1 rounded-2xl" />
              <Skeleton
                className={`h-3 w-12 ${i % 2 === 0 ? "" : "self-end"}`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Input skeleton */}
      <div className="shrink-0 p-4 border-t border-border">
        <div className="flex gap-2">
          <Skeleton className="flex-1 h-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>
    </div>
  );
}
