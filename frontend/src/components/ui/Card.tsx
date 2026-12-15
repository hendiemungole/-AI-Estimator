import { ReactNode } from "react";

type CardVariant = "default" | "stat" | "cta" | "interactive";

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles: Record<CardVariant, string> = {
  default: "bg-white border border-gray-200 shadow-xs",
  stat: "bg-white border border-gray-200 shadow-xs",
  cta: "bg-gradient-to-r from-teal to-teal-dark text-white border-0",
  interactive:
    "bg-white border border-gray-200 shadow-xs hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer",
};

const paddingStyles: Record<string, string> = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const Card = ({
  children,
  variant = "default",
  className = "",
  padding = "md",
}: CardProps) => (
  <div
    className={`
      rounded-[var(--radius-md)]
      ${variantStyles[variant]}
      ${paddingStyles[padding]}
      ${className}
    `}
  >
    {children}
  </div>
);
