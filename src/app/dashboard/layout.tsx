"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  LayoutDashboard,
  FolderKanban,
  UploadCloud,
  Compass,
  Users,
  Bell,
  BarChart3,
  MessageSquareText,
  Trophy,
  Megaphone,
  CalendarDays,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

/* ─── Types ─── */
interface Profile {
  name: string;
  usn: string;
  department: string;
  year: string;
  email: string;
  avatar?: string;
}

/* ─── Nav Section ─── */
interface NavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
  hasBadge?: boolean;
  badgeCount?: number;
  disabled?: boolean;
  disabledLabel?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

/* ─── Sidebar Content (shared between mobile & desktop) ─── */
function SidebarContent({
  profile,
  unreadCount,
  projectCount,
  feedbackCount,
  pathname,
  onClose,
}: {
  profile: Profile | null;
  unreadCount: number;
  projectCount: number;
  feedbackCount: number;
  pathname: string;
  onClose?: () => void;
}) {
  const navSections: NavSection[] = [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
      ],
    },
    {
      title: "Projects",
      items: [
        {
          label: "My Projects",
          icon: FolderKanban,
          href: "/dashboard/projects",
          hasBadge: true,
          badgeCount: projectCount,
        },
        { label: "Submit Project", icon: UploadCloud, href: "/dashboard/submit" },
        {
          label: "Explorer",
          icon: Compass,
          href: "/dashboard/explore",
          badge: "Live",
        },
      ],
    },
    {
      title: "Collaboration",
      items: [
        { label: "Team Management", icon: Users, href: "/dashboard/team" },
        {
          label: "Notifications",
          icon: Bell,
          href: "/dashboard/notifications",
          hasBadge: true,
          badgeCount: unreadCount,
        },
      ],
    },
    {
      title: "Insights",
      items: [
        { label: "Analytics", icon: BarChart3, href: "/dashboard/analytics" },
        {
          label: "Faculty Feedback",
          icon: MessageSquareText,
          href: "/dashboard/feedback",
          hasBadge: true,
          badgeCount: feedbackCount,
        },
        { label: "Leaderboard", icon: Trophy, href: "/dashboard/leaderboard" },
      ],
    },
    {
      title: "Schedule",
      items: [
        { label: "Announcements", icon: Megaphone, href: "/dashboard/announcements" },
        { label: "Calendar & Deadlines", icon: CalendarDays, href: "/dashboard/calendar" },
      ],
    },
    {
      title: "Account",
      items: [
        { label: "Settings", icon: Settings, href: "/dashboard/settings" },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <Link
        href="/dashboard"
        onClick={onClose}
        className="flex items-center gap-3 px-5 py-6 group"
      >
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/25">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          Project<span className="gradient-text">Hub</span>
        </span>
      </Link>

      {/* Nav items */}
      <nav className="flex-1 px-3 mt-2 space-y-5 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.title}>
            {/* Section label */}
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-white/20">
              {section.title}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                const badgeValue = item.hasBadge
                  ? item.badgeCount || 0
                  : undefined;

                return (
                  <Link
                    key={item.href}
                    href={item.disabled ? "#" : item.href}
                    onClick={
                      item.disabled
                        ? (e) => {
                            e.preventDefault();
                            onClose?.();
                          }
                        : onClose
                    }
                    className={`
                      relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                      transition-all duration-200 group
                      ${
                        item.disabled
                          ? "text-white/20 cursor-not-allowed"
                          : isActive
                            ? "bg-violet-500/10 text-violet-300"
                            : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                      }
                    `}
                  >
                    {/* Active left accent */}
                    {isActive && !item.disabled && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-gradient-to-b from-violet-500 to-cyan-500"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                    <div className="relative shrink-0">
                      <item.icon
                        className={`w-[18px] h-[18px] ${
                          item.disabled
                            ? "text-white/15"
                            : isActive
                              ? "text-violet-400"
                              : "text-white/30 group-hover:text-white/50"
                        } transition-colors`}
                      />
                      {/* Count badge */}
                      {badgeValue !== undefined && badgeValue > 0 && (
                        <span className="absolute -top-1.5 -right-2 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-[10px] font-bold text-white shadow-lg shadow-red-500/30">
                          {badgeValue > 99 ? "99+" : badgeValue}
                        </span>
                      )}
                    </div>
                    <span className="flex-1">{item.label}</span>
                    {/* Static badge */}
                    {item.badge && !item.hasBadge && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                        {item.badge}
                      </span>
                    )}
                    {/* Disabled label */}
                    {item.disabled && item.disabledLabel && (
                      <span className="text-[10px] text-white/15 bg-white/[0.03] px-1.5 py-0.5 rounded-md border border-white/[0.06]">
                        {item.disabledLabel}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom: Student info + Logout */}
      <div className="mt-auto px-3 pb-4">
        <div className="h-px bg-white/[0.06] mb-3" />

        {/* Student card */}
        {profile ? (
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/40 to-cyan-500/40 border border-white/[0.08] text-xs font-bold text-white/80">
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white/80 truncate">
                {profile.name}
              </p>
              <p className="text-[11px] text-white/30 truncate">
                {profile.usn} · {profile.department}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.08] animate-pulse" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-24 rounded bg-white/[0.06] animate-pulse" />
              <div className="h-2.5 w-32 rounded bg-white/[0.04] animate-pulse" />
            </div>
          </div>
        )}

        {/* Logout */}
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-white/30 hover:text-red-400/80 hover:bg-red-500/[0.06] transition-all duration-200"
        >
          <LogOut className="w-[18px] h-[18px]" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
}

/* ─── Topbar ─── */
function Topbar({
  profile,
  unreadCount,
  onMenuClick,
}: {
  profile: Profile | null;
  unreadCount: number;
  onMenuClick: () => void;
}) {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 z-30 flex items-center justify-between px-4 md:px-6 glass-strong border-b border-white/[0.06]">
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-white/50 hover:text-white/80 hover:bg-white/[0.04] transition-all duration-200"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link
          href="/dashboard"
          className="md:hidden flex items-center gap-2 mr-1"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-sm font-bold text-white">
            Project<span className="gradient-text">Hub</span>
          </span>
        </Link>
      </div>

      {/* Right: notification + avatar */}
      <div className="flex items-center gap-2">
        <Link
          href="/dashboard/notifications"
          className="relative flex items-center justify-center w-9 h-9 rounded-lg text-white/50 hover:text-white/80 hover:bg-white/[0.04] transition-all duration-200"
        >
          <Bell className="w-[18px] h-[18px]" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-[10px] font-bold text-white shadow-lg shadow-red-500/30">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>

        <Link href="/dashboard/profile" className="flex items-center">
          {profile ? (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/50 to-cyan-500/50 border border-white/[0.08] text-[11px] font-bold text-white/80 hover:border-violet-500/30 transition-colors">
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </div>
          ) : (
            <div className="flex h-8 w-8 rounded-full bg-white/[0.04] border border-white/[0.08] animate-pulse" />
          )}
        </Link>
      </div>
    </header>
  );
}

/* ─── Main Dashboard Layout ─── */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);

  // Fetch profile
  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          setProfile(data);
        }
      } catch {
        // Silently fail — use skeleton
      }
    }
    fetchProfile();
  }, []);

  // Fetch notifications count
  useEffect(() => {
    async function fetchNotifications() {
      try {
        const res = await fetch("/api/notifications");
        if (res.ok) {
          const data = await res.json();
          setUnreadCount(data.unreadCount ?? 0);
        }
      } catch {
        // Silently fail
      }
    }
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  // Fetch project count
  useEffect(() => {
    async function fetchProjectCount() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          setProjectCount(Array.isArray(data) ? data.length : 0);
        }
      } catch {
        // Silently fail
      }
    }
    fetchProjectCount();
  }, []);

  // Fetch feedback count
  useEffect(() => {
    async function fetchFeedbackCount() {
      try {
        const res = await fetch("/api/feedback");
        if (res.ok) {
          const data = await res.json();
          setFeedbackCount(Array.isArray(data) ? data.filter((f: { replied: boolean }) => !f.replied).length : 0);
        }
      } catch {
        // Silently fail
      }
    }
    fetchFeedbackCount();
  }, []);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className="min-h-screen bg-[#050510]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 z-40 bg-[#0a0a1a] border-r border-white/[0.06] flex-col">
        <SidebarContent
          profile={profile}
          unreadCount={unreadCount}
          projectCount={projectCount}
          feedbackCount={feedbackCount}
          pathname={pathname}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={closeSidebar}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] z-50 bg-[#0a0a1a] border-r border-white/[0.06] flex flex-col md:hidden shadow-2xl shadow-black/40"
            >
              <button
                onClick={closeSidebar}
                className="absolute top-4 right-3 flex items-center justify-center w-8 h-8 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-all z-10"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
              <SidebarContent
                profile={profile}
                unreadCount={unreadCount}
                projectCount={projectCount}
                feedbackCount={feedbackCount}
                pathname={pathname}
                onClose={closeSidebar}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Topbar */}
      <Topbar
        profile={profile}
        unreadCount={unreadCount}
        onMenuClick={() => setSidebarOpen(true)}
      />

      {/* Main Content Area */}
      <main className="md:ml-64 pt-16 min-h-screen">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/[0.03] rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-600/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
