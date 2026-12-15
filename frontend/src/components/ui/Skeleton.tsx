interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: boolean;
}

export const Skeleton = ({
  className = "",
  width,
  height,
  rounded = false,
}: SkeletonProps) => (
  <div
    className={`skeleton ${rounded ? "rounded-full" : ""} ${className}`}
    style={{ width, height }}
  />
);

/* Preset skeleton patterns */
export const SkeletonText = ({ lines = 3 }: { lines?: number }) => (
  <div className="flex flex-col gap-2">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        className="h-4"
        width={i === lines - 1 ? "70%" : "100%"}
      />
    ))}
  </div>
);

export const SkeletonCard = () => (
  <div className="bg-white border border-gray-200 rounded-[var(--radius-md)] p-6">
    <div className="flex items-center gap-3 mb-4">
      <Skeleton className="w-10 h-10" rounded />
      <div className="flex-1 flex flex-col gap-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
    <SkeletonText lines={2} />
  </div>
);

export const SkeletonTableRow = () => (
  <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-100">
    <Skeleton className="h-4 w-[140px]" />
    <Skeleton className="h-4 w-[100px]" />
    <Skeleton className="h-4 w-[80px]" />
    <Skeleton className="h-6 w-[70px] rounded-full" />
    <Skeleton className="h-4 w-[90px]" />
    <Skeleton className="h-4 w-6" />
  </div>
);
