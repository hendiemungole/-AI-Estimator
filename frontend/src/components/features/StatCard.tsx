import { Card } from "../ui/Card";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sublabel?: string;
  trend?: {
    value: string;
    positive: boolean;
  };
  iconBg?: string;
}

export const StatCard = ({
  icon,
  label,
  value,
  sublabel,
  trend,
  iconBg = "bg-teal-light",
}: StatCardProps) => (
  <Card variant="stat">
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {label}
        </span>
        <span className="text-3xl sm:text-4xl font-extrabold text-charcoal">{value}</span>
        {sublabel && (
          <span className="text-sm text-gray-500">{sublabel}</span>
        )}
        {trend && (
          <span className={`text-sm font-medium ${trend.positive ? "text-success" : "text-error"}`}>
            {trend.positive ? "▲" : "▼"} {trend.value}
          </span>
        )}
      </div>
      <div
        className={`w-14 h-14 rounded-[var(--radius-lg)] flex items-center justify-center shrink-0 ${iconBg}`}
      >
        {icon}
      </div>
    </div>
  </Card>
);
