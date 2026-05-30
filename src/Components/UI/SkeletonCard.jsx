

export default function SkeletonCard() {
    return (
      <div className="my-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 animate-pulse">
        <div className="flex items-start gap-4">
          <div className="skeleton w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/5" />
            <div className="skeleton h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
          </div>
        </div>
        <div className="flex gap-2 items-center mt-4">
          <div className="skeleton h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
          <div className="skeleton h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
          <div className="skeleton h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    );
}