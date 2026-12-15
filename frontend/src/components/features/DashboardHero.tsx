import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const DashboardHero = () => {
  return (
    <div className="rounded-[var(--radius-lg)] overflow-hidden shadow-md">
      <div className="bg-gradient-to-r from-teal to-teal-dark text-white px-6 py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-xl font-bold">Ready to send your next estimate?</h2>
            <p className="text-sm text-teal-100 mt-2 max-w-lg">
              Create a professional estimate in seconds — share via email or SMS and
              get paid faster.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link href="/dashboard/estimates/new">
              <Button variant="secondary" size="md">Create New Estimate</Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-white px-6 py-4 border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
          <div className="text-sm text-gray-600">Recent activity and quick actions show here.</div>
          <div className="text-sm text-gray-500">Last synced: just now</div>
        </div>
      </div>
    </div>
  );
};
