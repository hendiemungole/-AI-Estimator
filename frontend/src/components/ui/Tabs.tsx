"use client";

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export const Tabs = ({ tabs, activeTab, onChange, className = "" }: TabsProps) => (
  <div className={`flex border-b border-gray-200 ${className}`} role="tablist">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        role="tab"
        aria-selected={tab.id === activeTab}
        onClick={() => onChange(tab.id)}
        className={`
          flex items-center gap-2 px-4 py-2.5 text-sm font-medium
          border-b-2 transition-colors duration-150 -mb-px cursor-pointer
          ${
            tab.id === activeTab
              ? "border-teal text-teal"
              : "border-transparent text-gray-500 hover:text-charcoal hover:border-gray-300"
          }
        `}
      >
        {tab.icon}
        {tab.label}
      </button>
    ))}
  </div>
);
