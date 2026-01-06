export function TreatmentsBlocksSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            {/* Letter heading skeleton */}
            <div className="flex justify-between items-center mr-4">
              <div className="h-7 w-12 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>

            {/* Treatment links skeleton */}
            <div className="flex flex-col gap-2">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-5 bg-gray-200 dark:bg-gray-700 rounded"
                  style={{ width: `${60 + Math.random() * 30}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TreatmentsByLetterSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-10 bg-gray-200 dark:bg-gray-700 rounded"
            style={{ width: `${70 + Math.random() * 20}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function AlphabetListSkeleton() {
  return (
    <div className="w-full bg-[#f2f6fb] dark:bg-gray-800 rounded-xl overflow-x-auto scrollbar-hide px-2">
      <div className="flex gap-6 p-4 w-max whitespace-nowrap xl:w-full xl:justify-center animate-pulse">
        {Array.from({ length: 26 }).map((_, i) => (
          <div
            key={i}
            className="h-7 w-7 bg-gray-300 dark:bg-gray-600 rounded"
          />
        ))}
        <div className="h-7 w-7 bg-gray-300 dark:bg-gray-600 rounded" />
      </div>
    </div>
  );
}
