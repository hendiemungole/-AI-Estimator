import type { EstimateStatus } from "@/app/lib/types";

type BadgeVariant = "draft" | "sent" | "approved" | "rejected" | "info" | "warning";

interface BadgeProps {
  variant?: BadgeVariant;
  status?: EstimateStatus;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  draft: "bg-gray-100 text-gray-600",
  sent: "bg-info-light text-info",
  approved: "bg-success-light text-success",
  rejected: "bg-error-light text-error",
  info: "bg-info-light text-info",
  warning: "bg-warning-light text-warning",
};

const dotColors: Record<BadgeVariant, string> = {
  draft: "bg-gray-400",
  sent: "bg-info",
  approved: "bg-success",
  rejected: "bg-error",
  info: "bg-info",
  warning: "bg-warning",
};

function statusToVariant(status?: EstimateStatus): BadgeVariant {
  if (!status) return "draft";
  return status as BadgeVariant;
}

export const Badge = ({
  variant,
  status,
  children,
  className = "",
  dot = false,
}: BadgeProps) => {
  const v = variant || statusToVariant(status);
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-0.5
        text-xs font-medium rounded-[var(--radius-full)] whitespace-nowrap
        ${variantStyles[v]}
        ${className}
      `}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[v]}`} />
      )}
      {children}
    </span>
  );
};
