export function SymptomsListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-2 animate-pulse"
        >
          <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      ))}
    </div>
  );
}

export function SymptomDetailsContentSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-4">
        <div className="h-8 w-2/3 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-5 w-full bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-5 w-4/5 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>

      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-10 w-32 bg-gray-200 dark:bg-gray-700 rounded-lg"
          />
        ))}
      </div>

      <div className="h-7 w-64 bg-gray-200 dark:bg-gray-700 rounded" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>

            <div className="flex gap-2 pt-2">
              <div className="h-10 flex-1 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-10 flex-1 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SymptomsByLetterSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />

      <div className="space-y-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-12 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

export function SymptomsBlocksSkeleton() {
  return (
    <div className="animate-pulse">
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <li key={i} className="flex flex-col gap-2">
            {/* Letter heading skeleton */}
            <div className="flex justify-between items-center">
              <div className="h-7 w-12 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>

            {/* Symptom links skeleton */}
            <div className="flex flex-col gap-2">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-5 bg-gray-200 dark:bg-gray-700 rounded"
                  style={{ width: `${60 + Math.random() * 30}%` }}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AlphabetListSkeleton() {
  return (
    <div className="w-full bg-[#f2f6fb] rounded-xl overflow-x-auto scrollbar-hide px-2">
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
