"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Bell, Settings, Menu, LogOut, User } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { currentUser, notifications } from "@/app/lib/mock-data";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node))
        setShowNotifs(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setShowProfile(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 flex items-center px-4 lg:px-6 gap-4">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-[var(--radius-sm)] text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile search button */}
      <button
        onClick={() => setMobileSearchOpen(true)}
        className="lg:hidden p-2 rounded-[var(--radius-sm)] text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
      >
        <Search className="h-5 w-5" />
      </button>

      {/* Search (desktop) */}
      <div className="hidden sm:flex-1 sm:flex sm:max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search estimates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-sm bg-gray-50 border border-gray-200
                       rounded-[var(--radius-md)] placeholder:text-gray-400
                       focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal
                       transition-colors"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => {
              setShowNotifs(!showNotifs);
              setShowProfile(false);
            }}
            className="relative p-2 rounded-[var(--radius-sm)] text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-[var(--radius-md)] shadow-lg border border-gray-200 z-50">
              <div className="px-4 py-3 border-b border-gray-100">
                <h4 className="text-sm font-semibold text-charcoal">Notifications</h4>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${
                      !n.read ? "bg-teal-50" : ""
                    }`}
                  >
                    <p className="text-sm font-medium text-charcoal">{n.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Settings */}
        <Link
          href="/dashboard/settings"
          className="p-2 rounded-[var(--radius-sm)] text-gray-500 hover:bg-gray-100 transition-colors hidden sm:flex"
        >
          <Settings className="h-5 w-5" />
        </Link>

        {/* Profile */}
        <div ref={profileRef} className="relative ml-1">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifs(false);
            }}
            className="flex items-center gap-2 p-1 rounded-[var(--radius-md)] hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Avatar name={currentUser.fullName} size="sm" />
            <span className="text-sm font-medium text-charcoal hidden md:block">
              {currentUser.fullName}
            </span>
          </button>

          {showProfile && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-[var(--radius-md)] shadow-lg border border-gray-200 py-1 z-50">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-medium text-charcoal">{currentUser.fullName}</p>
                <p className="text-xs text-gray-500">{currentUser.companyName}</p>
              </div>
              <Link
                href="/dashboard/settings"
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={() => setShowProfile(false)}
              >
                <User className="h-4 w-4" />
                Profile Settings
              </Link>
              <button
                onClick={() => {
                  localStorage.removeItem("authToken");
                  router.push("/login");
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-error hover:bg-error-light transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile search overlay */}
      {mobileSearchOpen && (
        <div className="fixed left-0 right-0 top-16 z-50 p-3 bg-white border-b border-gray-200 shadow-sm">
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              autoFocus
              type="text"
              placeholder="Search estimates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-10 text-sm bg-gray-50 border border-gray-200 rounded-[var(--radius-md)] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal transition-colors"
            />
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 p-1"
              aria-label="Close search"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
