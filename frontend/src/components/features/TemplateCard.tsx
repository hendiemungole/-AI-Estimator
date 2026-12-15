"use client";

import { Card } from "../ui/Card";
import { Dropdown } from "../ui/Dropdown";
import { Edit, Copy, Trash2, FileText } from "lucide-react";
import type { Template } from "@/app/lib/types";

interface TemplateCardProps {
  template: Template;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export const TemplateCard = ({
  template,
  onEdit,
  onDuplicate,
  onDelete,
}: TemplateCardProps) => (
  <Card variant="interactive" padding="none">
    {/* Preview area */}
    <div className="h-36 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center border-b border-gray-100 rounded-t-[var(--radius-md)]">
      <div className="w-16 h-16 rounded-[var(--radius-lg)] bg-white shadow-sm flex items-center justify-center">
        <FileText className="h-8 w-8 text-teal" />
      </div>
    </div>

    {/* Content */}
    <div className="p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex flex-col min-w-0 flex-1">
          <h4 className="text-sm font-semibold text-charcoal truncate">
            {template.name}
          </h4>
          <span className="text-xs text-gray-400 mt-0.5">
            {template.category}
          </span>
        </div>
        <Dropdown
          items={[
            {
              label: "Edit",
              icon: <Edit className="h-4 w-4" />,
              onClick: onEdit || (() => {}),
            },
            {
              label: "Duplicate",
              icon: <Copy className="h-4 w-4" />,
              onClick: onDuplicate || (() => {}),
            },
            {
              label: "Delete",
              icon: <Trash2 className="h-4 w-4" />,
              onClick: onDelete || (() => {}),
              danger: true,
              divider: true,
            },
          ]}
        />
      </div>
      <p className="text-xs text-gray-500 line-clamp-2 mb-3">
        {template.description}
      </p>
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>Used {template.usageCount} times</span>
        <span>Updated {formatDate(template.updatedAt)}</span>
      </div>
    </div>
  </Card>
);
