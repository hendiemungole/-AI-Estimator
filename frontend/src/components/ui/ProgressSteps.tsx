import { Check } from "lucide-react";

interface Step {
  id: number;
  label: string;
}

interface ProgressStepsProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export const ProgressSteps = ({
  steps,
  currentStep,
  className = "",
}: ProgressStepsProps) => {
  return (
    <div className={`flex items-center w-full ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div
            key={step.id}
            className={`flex items-center ${isLast ? "" : "flex-1"}`}
          >
            {/* Step circle + label */}
            <div className="flex items-center gap-2.5">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  shrink-0 transition-colors duration-200
                  ${
                    isCompleted
                      ? "bg-teal text-white"
                      : isActive
                        ? "bg-teal text-white"
                        : "bg-gray-200 text-gray-500"
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  step.id
                )}
              </div>
              <span
                className={`
                  text-sm font-medium whitespace-nowrap hidden sm:block
                  ${isActive ? "text-teal" : isCompleted ? "text-charcoal" : "text-gray-400"}
                `}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div className="flex-1 mx-4">
                <div
                  className={`h-[2px] rounded-full transition-colors duration-200 ${
                    isCompleted ? "bg-teal" : "bg-gray-200"
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
