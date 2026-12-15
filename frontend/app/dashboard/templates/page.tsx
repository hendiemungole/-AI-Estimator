"use client";

import { useState } from "react";
import { Search, Plus, LayoutTemplate, Clock, Trash2 } from "lucide-react";
import { templates } from "@/app/lib/mock-data";

const categoryColors: Record<string, string> = {
  "Lawn Maintenance": "var(--color-teal-50)",
  "Landscaping": "var(--color-orange-50)",
  "Irrigation": "var(--color-info-light)",
  "Hardscaping": "var(--color-warning-light)",
};

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(templates.map((t) => t.category)))];

  const filtered = templates.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-charcoal)" }}>Templates</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--color-gray-500)", marginTop: "4px" }}>
            Reusable estimate templates to speed up your workflow.
          </p>
        </div>
        <button
          id="create-template-btn"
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
            border: "none",
            cursor: "pointer",
          }}
        >
          <Plus size={16} />
          New Template
        </button>
      </div>

      {/* Search + Category Filter */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1", minWidth: "200px" }}>
          <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--color-gray-400)" }} />
          <input
            id="templates-search"
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 12px 9px 36px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-gray-300)",
              fontSize: "0.875rem",
              outline: "none",
              background: "white",
              boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              id={`cat-filter-${cat.replace(/\s+/g, "-").toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "7px 14px",
                borderRadius: "var(--radius-full)",
                border: "1px solid",
                borderColor: activeCategory === cat ? "var(--color-teal)" : "var(--color-gray-200)",
                background: activeCategory === cat ? "var(--color-teal)" : "white",
                color: activeCategory === cat ? "white" : "var(--color-gray-600)",
                fontSize: "0.8125rem",
                fontWeight: activeCategory === cat ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Template Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "64px", color: "var(--color-gray-400)", fontSize: "0.875rem" }}>
          No templates found.
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
          {filtered.map((tpl) => (
            <div
              key={tpl.id}
              id={`template-card-${tpl.id}`}
              style={{
                background: "white",
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--color-gray-200)",
                boxShadow: "var(--shadow-sm)",
                overflow: "hidden",
                transition: "box-shadow 0.2s, transform 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  padding: "20px",
                  background: categoryColors[tpl.category] ?? "var(--color-gray-50)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "var(--radius-lg)",
                    background: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <LayoutTemplate size={22} color="var(--color-teal)" />
                </div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "var(--radius-full)",
                    background: "white",
                    color: "var(--color-gray-600)",
                  }}
                >
                  {tpl.category}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: "16px 20px 20px" }}>
                <h3 style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)", marginBottom: "6px" }}>
                  {tpl.name}
                </h3>
                <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)", lineHeight: "1.5", marginBottom: "16px" }}>
                  {tpl.description}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px", color: "var(--color-gray-400)", fontSize: "0.75rem" }}>
                    <Clock size={13} />
                    {new Date(tpl.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    · Used {tpl.usageCount}×
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      id={`use-template-${tpl.id}`}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "var(--radius-md)",
                        border: "none",
                        background: "var(--color-teal)",
                        color: "white",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Use
                    </button>
                    <button
                      id={`delete-template-${tpl.id}`}
                      style={{
                        padding: "6px",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--color-gray-200)",
                        background: "white",
                        color: "var(--color-gray-400)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
