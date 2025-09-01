import { memo } from "react";

const SkeletonLoader = memo(({ className = "", rows = 3 }) => {
  return (
    <div className={`animate-pulse ${className}`}>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="mb-4">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      ))}
    </div>
  );
});

const TableSkeleton = memo(() => {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-50 border-b">
        <div className="flex">
          <div className="px-6 py-3 flex-1">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </div>
          <div className="px-6 py-3 flex-1">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </div>
        </div>
      </div>
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="border-b">
          <div className="flex">
            <div className="px-6 py-4 flex-1">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </div>
            <div className="px-6 py-4 flex-1">
              <div className="h-4 bg-gray-200 rounded w-40"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
});

const CardSkeleton = memo(() => {
  return (
    <div className="animate-pulse">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="h-6 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="p-6">
          <TableSkeleton />
        </div>
      </div>
    </div>
  );
});

SkeletonLoader.displayName = "SkeletonLoader";
TableSkeleton.displayName = "TableSkeleton";
CardSkeleton.displayName = "CardSkeleton";

export { SkeletonLoader, TableSkeleton, CardSkeleton };
export default SkeletonLoader;
