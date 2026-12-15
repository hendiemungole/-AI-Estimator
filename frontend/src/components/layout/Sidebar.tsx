"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FilePlus,
  Clock,
  LayoutTemplate,
  Settings,
  HelpCircle,
} from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { currentUser } from "@/app/lib/mock-data";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "New Estimate", href: "/dashboard/estimates/new", icon: FilePlus },
  { label: "Recent Estimates", href: "/dashboard/estimates", icon: Clock },
  { label: "Templates", href: "/dashboard/templates", icon: LayoutTemplate },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help & Docs", href: "/dashboard/help", icon: HelpCircle },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar = ({ open, onClose }: SidebarProps) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-[240px] bg-white border-r border-gray-200
          flex flex-col transition-transform duration-200
          lg:translate-x-0 lg:static lg:z-auto
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-gray-200 shrink-0">
          <div className="w-8 h-8 bg-teal rounded-[var(--radius-sm)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="text-base font-bold text-charcoal hidden sm:block">AI Estimator</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)]
                      text-sm font-medium transition-colors duration-150
                      ${
                        active
                          ? "bg-teal text-white"
                          : "text-gray-600 hover:bg-gray-100 hover:text-charcoal"
                      }
                    `}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User card */}
        <div className="px-3 pb-4 mt-auto">
          <div className="flex items-center gap-3 px-3 py-3 rounded-[var(--radius-md)] bg-gray-50">
            <Avatar name={currentUser.fullName} size="sm" />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium text-charcoal truncate">
                {currentUser.companyName}
              </span>
              <span className="text-xs text-gray-500 truncate">
                {currentUser.email}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
