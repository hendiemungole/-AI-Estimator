"use client";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  id?: string;
}

export const Toggle = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  id,
}: ToggleProps) => {
  const toggleId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <label
      htmlFor={toggleId}
      className={`flex items-start gap-3 cursor-pointer select-none ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <button
        id={toggleId}
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`
          relative shrink-0 w-10 h-[22px] rounded-full transition-colors duration-200 mt-0.5
          ${checked ? "bg-teal" : "bg-gray-300"}
          ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
        `}
      >
        <span
          className={`
            absolute top-[2px] left-[2px] w-[18px] h-[18px]
            rounded-full bg-white shadow-sm transition-transform duration-200
            ${checked ? "translate-x-[18px]" : "translate-x-0"}
          `}
        />
      </button>
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <span className="text-sm font-medium text-charcoal">{label}</span>
          )}
          {description && (
            <span className="text-xs text-gray-500 mt-0.5">{description}</span>
          )}
        </div>
      )}
    </label>
  );
};
