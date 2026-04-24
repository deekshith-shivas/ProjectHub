"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  ClipboardList,
  FileText,
  FileDown,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  Search,
  User,
} from "lucide-react";
import { LogoutModal } from "@/components/LogoutModal";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import FacultyQuickActions from "@/components/faculty/quick-actions";

function FacultySidebar(props: {
  compact?: boolean;
  pathname: string;
  navItems: Array<{ label: string; href: string; icon: React.ComponentType<{ className?: string }> }>;
  unreadCount: number;
  profile: { name?: string; department?: string } | null;
  initials: string;
  onNavigate: () => void;
  onLogout: () => void;
}) {
  return (
    <div className={cn("flex h-full flex-col", props.compact ? "w-full" : "w-[260px]")}>
      <div className="flex items-center gap-3 px-5 py-4">
        <div className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-white">
          <GraduationCap className="size-5" />
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-white">ProjectHub</div>
          <div className="text-xs font-medium text-white/70">Faculty Dashboard</div>
        </div>
      </div>

      <div className="px-5 pb-4">
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
          <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600/20 text-white font-semibold">
            {props.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-white">{props.profile?.name || "Faculty"}</div>
            <div className="mt-0.5 flex items-center gap-2">
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white/80">
                FACULTY
              </span>
              <span className="truncate text-xs text-white/60">{props.profile?.department || "Department"}</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-1">
          {props.navItems.map((item) => {
            const active = props.pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={props.onNavigate}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition",
                    "hover:bg-white/10 hover:text-white",
                    active && "bg-blue-600 text-white hover:bg-blue-600"
                  )}
                >
                  <item.icon className={cn("size-4", active ? "text-white" : "text-white/80")} />
                  <span className="flex-1">{item.label}</span>
                  {item.href === "/faculty/notifications" && props.unreadCount > 0 ? (
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                      {props.unreadCount}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-3 pb-4">
        <button
          type="button"
          onClick={props.onLogout}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition",
            "hover:bg-red-600/20 hover:text-white"
          )}
        >
          <LogOut className="size-4 text-white/80" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default function FacultyLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profile, setProfile] = useState<{ name?: string; department?: string } | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("/api/faculty/profile");
        if (res.ok) setProfile(await res.json());
      } catch (err) { }
    }
    async function fetchUnread() {
      try {
        const res = await fetch("/api/notifications");
        if (!res.ok) return;
        const json = await res.json();
        setUnreadCount(json?.unreadCount || 0);
      } catch { }
    }
    fetchProfile();
    fetchUnread();
  }, []);

  const navItems = useMemo(
    () => [
      { label: "Overview", icon: LayoutDashboard, href: "/faculty" },
      { label: "Review Queue", icon: FileText, href: "/faculty/review-queue" },
      { label: "My Students", icon: GraduationCap, href: "/faculty/students" },
      { label: "Grading & Rubrics", icon: ClipboardList, href: "/faculty/rubrics" },
      { label: "Feedback History", icon: MessageSquare, href: "/faculty/feedback-history" },
      { label: "Calendar & Deadlines", icon: Calendar, href: "/faculty/calendar" },
      { label: "Announcements", icon: Megaphone, href: "/faculty/announcements" },
      { label: "Department", icon: Building2, href: "/faculty/department" },
      { label: "Reports & Exports", icon: FileDown, href: "/faculty/reports" },
      { label: "Resources & Materials", icon: BookOpen, href: "/faculty/resources" },
      { label: "Notifications", icon: Bell, href: "/faculty/notifications" },
      { label: "Profile Settings", icon: User, href: "/faculty/settings" },
      { label: "Analytics", icon: BarChart3, href: "/faculty/analytics" },
    ],
    []
  );

  const initials = useMemo(() => {
    const name = profile?.name || "Faculty";
    return name
      .split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }, [profile?.name]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-[260px] lg:flex-col bg-[#172554]">
        <FacultySidebar
          pathname={pathname}
          navItems={navItems as any}
          unreadCount={unreadCount}
          profile={profile}
          initials={initials}
          onNavigate={() => setMobileNavOpen(false)}
          onLogout={() => setShowLogout(true)}
        />
      </aside>

      {/* Topbar */}
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur lg:ml-[260px]">
        <div className="lg:hidden">
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open navigation">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-[#172554] border-none">
              <FacultySidebar
                compact
                pathname={pathname}
                navItems={navItems as any}
                unreadCount={unreadCount}
                profile={profile}
                initials={initials}
                onNavigate={() => setMobileNavOpen(false)}
                onLogout={() => setShowLogout(true)}
              />
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-semibold">
          Faculty Dashboard
        </div>

        <div className="relative ml-auto w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none ring-blue-600/10 placeholder:text-slate-400 focus:ring-4"
            placeholder="Search projects, students…"
          />
        </div>

        <Button
          variant="outline"
          size="icon"
          aria-label="Notifications"
          onClick={() => router.push("/faculty/notifications")}
          className="relative"
        >
          <Bell className="size-4" />
          {unreadCount > 0 ? (
            <span className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          ) : null}
        </Button>

        <button
          type="button"
          onClick={() => router.push("/faculty/settings")}
          className="flex size-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 ring-1 ring-blue-600/15 hover:bg-blue-600/15"
          aria-label="Profile"
        >
          <span className="text-sm font-semibold">{initials}</span>
        </button>
      </header>

      {/* Content */}
      <main className="lg:ml-[260px]">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">
          {children}
        </div>
      </main>

      <FacultyQuickActions />
      {showLogout && <LogoutModal onCancel={() => setShowLogout(false)} />}
    </div>
  );
}
