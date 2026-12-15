"use client";

import { useEffect, useState } from "react";
import { FilePlus, FileText, DollarSign, CheckCircle, TrendingUp, Clock } from "lucide-react";
import { StatCard } from "@/components/features/StatCard";
import { EstimateTable } from "@/components/features/EstimateTable";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { dashboardStats, estimates } from "@/app/lib/mock-data";
import Link from "next/link";
import { DashboardHero } from "@/components/features/DashboardHero";
import { supabase } from '@/src/lib/supabase';

export default function DashboardPage() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then((res: any) => {
      const session = res?.data?.session;
      const userEmail = session?.user?.email ?? null;
      if (mounted) setEmail(userEmail);
    });
    return () => { mounted = false; };
  }, []);

  return (
    <div className="space-y-6">
      {/* ─── Header Row ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">{email ? `Welcome back, ${email}` : "Welcome back! Here's your business at a glance."}</p>
        </div>
        <Link href="/dashboard/estimates/new">
          <Button
            variant="primary"
            size="md"
            icon={<FilePlus className="h-4 w-4" />}
          >
            New Estimate
          </Button>
        </Link>
      </div>

      {/* ─── Stat Cards ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<FileText className="h-5 w-5 text-teal" />}
          label="Total Estimates"
          value={String(dashboardStats.totalEstimates)}
          sublabel={dashboardStats.totalEstimatesLabel}
          trend={{ value: "+12% vs last month", positive: true }}
          iconBg="bg-teal-light"
        />
        <StatCard
          icon={<Clock className="h-5 w-5 text-orange" />}
          label="Avg. Time"
          value={dashboardStats.avgTimeToEstimate}
          sublabel="Per estimate"
          trend={{ value: "30% faster", positive: true }}
          iconBg="bg-orange-light"
        />
        <StatCard
          icon={<CheckCircle className="h-5 w-5 text-success" />}
          label="Acceptance Rate"
          value={`${dashboardStats.acceptanceRate}%`}
          sublabel="This month"
          trend={{ value: "+5%", positive: true }}
          iconBg="bg-success-light"
        />
        <StatCard
          icon={<DollarSign className="h-5 w-5 text-teal-dark" />}
          label="Revenue"
          value={`$${(dashboardStats.revenueThisMonth / 1000).toFixed(1)}K`}
          sublabel="This month"
          trend={{ value: "+18%", positive: true }}
          iconBg="bg-teal-light"
        />
      </div>

      {/* ─── Hero / CTA ─────────────────────────────────────────────── */}
      <DashboardHero />

      {/* ─── Recent Estimates Table ─────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2>Recent Estimates</h2>
          <Link
            href="/dashboard/estimates"
            className="text-sm font-medium text-teal hover:text-teal-dark transition-colors"
          >
            View all →
          </Link>
        </div>
        <EstimateTable estimates={estimates} />
      </div>
    </div>
  );
}
