export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000] p-4 space-y-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Skeleton */}
        <div className="h-16 bg-white dark:bg-[#1C1C1E] rounded-2xl animate-pulse" />
        
        {/* Active course Banner Skeleton */}
        <div className="h-44 bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse" />

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white dark:bg-[#1C1C1E] rounded-2xl h-24 animate-pulse border border-gray-100 dark:border-gray-800" />
          ))}
        </div>

        {/* Course Catalog Grid Skeleton */}
        <div className="space-y-4">
          <div className="w-32 h-6 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map(i => (
              <div key={i} className="bg-white dark:bg-[#1C1C1E] rounded-3xl h-80 animate-pulse border border-gray-100 dark:border-gray-800" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
