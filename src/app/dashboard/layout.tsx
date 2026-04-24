"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Globe, 
  Users, 
  MessageSquare, 
  Bell, 
  User, 
  Sparkles, 
  BarChart3, 
  Calendar,
  Award,
  Activity,
  BookOpen,
  Palette,
  GraduationCap,
  StickyNote,
  Flag,
  Lightbulb,
  MessagesSquare,
  ListTodo,
  FileText,
  Trophy,
  Bookmark,
  LogOut,
  Menu,
  Search,
  ChevronRight,
  X
} from "lucide-react";
import { LogoutModal } from "@/components/LogoutModal";
import { motion, AnimatePresence } from "framer-motion";

interface Profile {
  name: string;
  usn: string;
  department: string;
}

const navGroups = [
  {
    label: "MAIN",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/dashboard" },
      { id: "projects", label: "My Projects", icon: FolderKanban, href: "/dashboard/projects" },
      { id: "explore", label: "Explore Projects", icon: Globe, href: "/dashboard/explore" },
      { id: "teams", label: "Teams", icon: Users, href: "/dashboard/team" },
    ],
  },
  {
    label: "ACADEMIC",
    items: [
      { id: "deadlines", label: "Deadlines & Calendar", icon: Calendar, href: "/dashboard/deadlines" },
      { id: "milestones", label: "Project Milestones", icon: Flag, href: "/dashboard/milestones" },
      { id: "ideas", label: "Idea Board", icon: Lightbulb, href: "/dashboard/ideas" },
      { id: "peerReview", label: "Peer Review Hub", icon: MessagesSquare, href: "/dashboard/peer-review" },
    ],
  },
  {
    label: "GROWTH",
    items: [
      { id: "analytics", label: "Analytics", icon: BarChart3, href: "/dashboard/analytics" },
      { id: "skills", label: "Skill Tracker", icon: GraduationCap, href: "/dashboard/skills" },
      { id: "badges", label: "Achievements & Badges", icon: Award, href: "/dashboard/badges" },
      { id: "leaderboard", label: "Department Leaderboard", icon: Trophy, href: "/dashboard/leaderboard" },
      { id: "weeklyReport", label: "Weekly Report", icon: FileText, href: "/dashboard/weekly-report" },
    ],
  },
  {
    label: "RESOURCES",
    items: [
      { id: "resources", label: "Resource Library", icon: BookOpen, href: "/dashboard/resources" },
      { id: "portfolio", label: "Portfolio Builder", icon: Palette, href: "/dashboard/portfolio" },
      { id: "mentorship", label: "Mentorship Hub", icon: StickyNote, href: "/dashboard/mentorship" },
      { id: "ai", label: "AI Suggestions", icon: Sparkles, href: "/dashboard/ai-suggestions" },
    ],
  },
  {
    label: "ACCOUNT",
    items: [
      { id: "feedback", label: "Feedback Center", icon: MessageSquare, href: "/dashboard/feedback" },
      { id: "notifications", label: "Notifications", icon: Bell, href: "/dashboard/notifications" },
      { id: "activity", label: "Activity Timeline", icon: Activity, href: "/dashboard/activity" },
      { id: "saved", label: "Saved/Bookmarks", icon: Bookmark, href: "/dashboard/saved" },
      { id: "profile", label: "Profile Settings", icon: User, href: "/dashboard/settings" },
    ],
  },
] as const;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) setProfile(await res.json());
      } catch { }
    }
    fetchProfile();
  }, []);

  const getPageTitle = () => {
    for (const group of navGroups) {
      const active = group.items.find((i) => i.href === pathname);
      if (active) return active.label;
    }
    return "Dashboard";
  };

  const flatNavItems = navGroups.flatMap((g) => g.items);

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* ── Sidebar (Desktop) ── */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-[#172554] text-white hidden lg:flex flex-col z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white">PH</div>
          <span className="font-bold text-lg tracking-tight">ProjectHub</span>
        </div>

        <div className="mt-10 px-4 flex-1 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-6">
              <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                        isActive
                          ? "bg-[#2563EB] text-white shadow-lg shadow-blue-900/40"
                          : "text-slate-300/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <item.icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-300/70 group-hover:text-white"}`} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 mt-auto">
          <button 
            onClick={() => setShowLogout(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all group"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>

          <div 
            onClick={() => router.push("/dashboard/settings")}
            className="mt-4 p-3 bg-white/5 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-all border border-white/5"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-sm font-bold text-white uppercase">
              {profile?.name?.[0] || "S"}
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-xs font-bold truncate">{profile?.name || "Student"}</div>
              <div className="text-[10px] text-slate-500 truncate uppercase tracking-widest">{profile?.department || "BCA"}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Mobile Sidebar Header ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#172554] text-white z-[70] lg:hidden flex flex-col"
            >
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white">PH</div>
                  <span className="font-bold text-lg tracking-tight">ProjectHub</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white p-2">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-8 px-4 flex-1 space-y-1 overflow-y-auto">
                {navGroups.map((group) => (
                  <div key={group.label} className="mb-6">
                    <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      {group.label}
                    </div>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                          <Link
                            key={item.id}
                            href={item.href}
                            onClick={() => setSidebarOpen(false)}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                              isActive
                                ? "bg-[#2563EB] text-white shadow-lg shadow-blue-900/40"
                                : "text-slate-300/80 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 mt-auto">
                <div 
                  onClick={() => router.push("/dashboard/settings")}
                  className="p-4 bg-white/5 rounded-2xl flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-sm font-bold text-white uppercase">
                    {profile?.name?.[0] || "S"}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="text-sm font-bold truncate">{profile?.name || "Student"}</div>
                    <div className="text-[10px] text-slate-500 truncate uppercase tracking-widest">{profile?.department || "BCA"}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Main Content Area ── */}
      <div className="flex-1 flex flex-col lg:pl-64 min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight hidden sm:block">
              {getPageTitle()}
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-1 max-w-sm mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search command center..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm transition-all focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-3">
            <Link href="/dashboard/notifications" className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-white"></span>
            </Link>
            <div 
              onClick={() => router.push("/dashboard/settings")}
              className="flex items-center gap-2 pl-2 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {profile?.name?.[0] || "S"}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Section Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </main>
      </div>

      {showLogout && <LogoutModal onCancel={() => setShowLogout(false)} />}
    </div>
  );
}
