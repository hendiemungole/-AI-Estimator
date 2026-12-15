"use client";

import { useEffect, useState } from "react";
import { Search, Filter, ChevronDown, Eye, Send, MoreHorizontal } from "lucide-react";
import { estimates as mockEstimates } from "@/app/lib/mock-data";
import Link from "next/link";
import { supabase } from '@/src/lib/supabase';

const statusColors: Record<string, { bg: string; color: string; label: string }> = {
  draft:    { bg: "var(--color-gray-100)",     color: "var(--color-gray-600)",  label: "Draft" },
  sent:     { bg: "var(--color-info-light)",   color: "var(--color-info)",      label: "Sent" },
  approved: { bg: "var(--color-success-light)",color: "var(--color-success)",   label: "Approved" },
  rejected: { bg: "var(--color-error-light)",  color: "var(--color-error)",     label: "Rejected" },
};

export default function EstimatesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [estimates, setEstimates] = useState(mockEstimates);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const { data, error } = await supabase.from('estimates').select('*').order('created_at', { ascending: false }).limit(50);
        if (error) throw error;
        if (!mounted) return;
        if (data && data.length > 0) {
          // map supabase rows to UI shape expected by components
          const mapped = data.map((r: any) => ({
            id: r.id,
            estimateNumber: r.estimate_number ?? `EST-${r.id}`,
            userId: r.user_id,
            customerName: r.customer_name,
            customerEmail: r.customer_email,
            customerPhone: r.customer_phone,
            jobType: r.job_type,
            jobAddress: r.job_address,
            propertyType: r.property_type,
            jobDescription: r.job_description,
            photosUrls: r.photos_urls ?? [],
            lineItems: r.line_items ?? [],
            subtotal: r.subtotal ?? 0,
            tax: r.tax ?? 0,
            total: r.total ?? 0,
            status: r.status ?? 'draft',
            createdAt: r.created_at,
            sentAt: r.sent_at,
            approvedAt: r.approved_at,
          }));
          setEstimates(mapped as any);
        }
      } catch (err) {
        // keep mock data on error
        console.warn('Failed to load estimates from Supabase, using mock data', err);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = estimates.filter((e) => {
    const matchesSearch =
      e.customerName.toLowerCase().includes(search.toLowerCase()) ||
      e.estimateNumber.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || e.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-charcoal)" }}>Estimates</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--color-gray-500)", marginTop: "4px" }}>
            {estimates.length} total estimates
          </p>
        </div>
        <Link
          href="/dashboard/estimates/new"
          id="new-estimate-btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "9px 20px",
            borderRadius: "var(--radius-md)",
            background: "var(--color-teal)",
            color: "white",
            fontWeight: 600,
            fontSize: "0.875rem",
            textDecoration: "none",
          }}
        >
          + New Estimate
        </Link>
      </div>

      {/* Filters */}
      <div
        style={{
          background: "white",
          borderRadius: "var(--radius-xl)",
          border: "1px solid var(--color-gray-200)",
          boxShadow: "var(--shadow-sm)",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", borderBottom: "1px solid var(--color-gray-100)", flexWrap: "wrap" }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "1", minWidth: "200px" }}>
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--color-gray-400)" }} />
            <input
              id="estimates-search"
              placeholder="Search by customer or estimate #..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px 8px 36px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--color-gray-300)",
                fontSize: "0.875rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* Status filter pills */}
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {["all", "draft", "sent", "approved", "rejected"].map((s) => (
              <button
                key={s}
                id={`filter-${s}`}
                onClick={() => setFilter(s)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid",
                  borderColor: filter === s ? "var(--color-teal)" : "var(--color-gray-200)",
                  background: filter === s ? "var(--color-teal)" : "white",
                  color: filter === s ? "white" : "var(--color-gray-600)",
                  fontSize: "0.8125rem",
                  fontWeight: filter === s ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  textTransform: "capitalize",
                }}
              >
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--color-gray-50)" }}>
                {["Estimate #", "Customer", "Job Type", "Total", "Status", "Date", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-gray-500)", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: "48px", textAlign: "center", color: "var(--color-gray-400)", fontSize: "0.875rem" }}>
                    No estimates found.
                  </td>
                </tr>
              ) : (
                filtered.map((est, i) => {
                  const s = statusColors[est.status] ?? statusColors.draft;
                  return (
                    <tr
                      key={est.id}
                      style={{
                        borderTop: i === 0 ? "none" : "1px solid var(--color-gray-100)",
                        transition: "background 0.1s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-gray-50)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                    >
                      <td style={{ padding: "14px 16px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-teal)", whiteSpace: "nowrap" }}>
                        {est.estimateNumber}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-charcoal)" }}>{est.customerName}</p>
                        <p style={{ fontSize: "0.75rem", color: "var(--color-gray-500)" }}>{est.customerEmail}</p>
                      </td>
                      <td style={{ padding: "14px 16px", fontSize: "0.875rem", color: "var(--color-gray-600)", whiteSpace: "nowrap" }}>
                        {est.jobType}
                      </td>
                      <td style={{ padding: "14px 16px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-charcoal)", whiteSpace: "nowrap" }}>
                        ${est.total.toLocaleString()}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          borderRadius: "var(--radius-full)",
                          background: s.bg,
                          color: s.color,
                          fontSize: "0.75rem",
                          fontWeight: 600,
                        }}>
                          {s.label}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px", fontSize: "0.8125rem", color: "var(--color-gray-500)", whiteSpace: "nowrap" }}>
                        {new Date(est.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            id={`view-${est.id}`}
                            title="View"
                            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-gray-500)", padding: "4px" }}
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            id={`send-${est.id}`}
                            title="Send"
                            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-gray-500)", padding: "4px" }}
                          >
                            <Send size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
