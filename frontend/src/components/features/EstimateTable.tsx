"use client";

import { useState } from "react";
import { Badge } from "../ui/Badge";
import { Dropdown } from "../ui/Dropdown";
import {
  Edit,
  Copy,
  Send,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import type { Estimate } from "@/app/lib/types";
import Link from "next/link";

interface EstimateTableProps {
  estimates: Estimate[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function capitalizeStatus(status: string): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export const EstimateTable = ({ estimates }: EstimateTableProps) => {
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.ceil(estimates.length / perPage);
  const start = (page - 1) * perPage;
  const visible = estimates.slice(start, start + perPage);

  return (
    <div className="bg-white border border-gray-200 rounded-[var(--radius-md)] shadow-xs overflow-hidden">
      {/* Table header */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-0 sm:min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left font-medium text-gray-500 uppercase tracking-wide px-4 py-2">
                Customer Name
              </th>
              <th className="text-left font-medium text-gray-500 uppercase tracking-wide px-3 py-2">
                Job Type
              </th>
              <th className="text-left font-medium text-gray-500 uppercase tracking-wide px-3 py-2">
                Amount
              </th>
              <th className="text-left font-medium text-gray-500 uppercase tracking-wide px-3 py-2">
                Status
              </th>
              <th className="text-left font-medium text-gray-500 uppercase tracking-wide px-3 py-2">
                Sent
              </th>
              <th className="text-right font-medium text-gray-500 uppercase tracking-wide px-4 py-2">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((est) => (
              <tr
                key={est.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/dashboard/estimates/${est.id}`}
                    className="text-sm font-medium text-charcoal hover:text-teal transition-colors"
                  >
                    {est.customerName}
                  </Link>
                </td>
                <td className="px-3 py-3 text-sm text-gray-600">
                  {est.jobType}
                </td>
                <td className="px-3 py-3 text-sm font-semibold text-charcoal">
                  {formatCurrency(est.total)}
                </td>
                <td className="px-3 py-3">
                  <Badge status={est.status} dot className="text-sm px-2 py-0.5">
                    {capitalizeStatus(est.status)}
                  </Badge>
                </td>
                <td className="px-3 py-3 text-sm text-gray-500">
                  {est.sentAt ? formatDate(est.sentAt) : "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  <Dropdown
                    items={[
                      {
                        label: "View",
                        icon: <Eye className="h-4 w-4" />,
                        onClick: () => {},
                      },
                      {
                        label: "Edit",
                        icon: <Edit className="h-4 w-4" />,
                        onClick: () => {},
                      },
                      {
                        label: "Duplicate",
                        icon: <Copy className="h-4 w-4" />,
                        onClick: () => {},
                      },
                      {
                        label: "Resend",
                        icon: <Send className="h-4 w-4" />,
                        onClick: () => {},
                      },
                      {
                        label: "Delete",
                        icon: <Trash2 className="h-4 w-4" />,
                        onClick: () => {},
                        danger: true,
                        divider: true,
                      },
                    ]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 bg-gray-50/30">
        <span className="text-xs text-gray-500">
          Showing {start + 1}–{Math.min(start + perPage, estimates.length)} of{" "}
          {estimates.length}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-[var(--radius-sm)] text-gray-500 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`
                w-8 h-8 text-xs font-medium rounded-[var(--radius-sm)] transition-colors cursor-pointer
                ${
                  page === i + 1
                    ? "bg-teal text-white"
                    : "text-gray-600 hover:bg-gray-200"
                }
              `}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-[var(--radius-sm)] text-gray-500 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
