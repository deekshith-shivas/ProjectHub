"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./admin.css";
import { LogoutModal } from "@/components/LogoutModal";

// --- Import New Modular Sections ---
import { CommandCenter } from "@/components/admin/sections/CommandCenter";
import { LiveMonitor } from "@/components/admin/sections/LiveMonitor";
import { GlobalSearch } from "@/components/admin/sections/GlobalSearch";
import { Submissions, ApprovalDesk, AssignmentHub, ProjectAnalytics } from "@/components/admin/sections/ProjectManagement";
import { StudentsList, FacultyList, WorkloadBalance, MentorshipMap } from "@/components/admin/sections/UserManagement";
import { IdeaBoardAdmin, PeerReviewsAdmin, AchievementsAdmin, CalendarAdmin, LeaderboardAdmin } from "@/components/admin/sections/AcademicControl";
import { NotificationsAdmin, AnnouncementsAdmin, EmailTemplates } from "@/components/admin/sections/CommunicationSys";
import { SecurityCenter, ActivityLogs, ExportCenter, Branding, SystemSettings } from "@/components/admin/sections/SystemSecurity";

export default function AdminDashboardClient({ initialData }: { initialData: any }) {
  const router = useRouter();
  const [page, setPage] = useState("dash");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 1200); }, []);

  const nav = (id: string) => { 
    if (id === "logout") { setShowLogout(true); return; }
    setPage(id); 
    setSidebarOpen(false); 
    window.scrollTo({ top:0, behavior:"smooth" }); 
  };

  const navItems = [
    { section: "Command Center" },
    { id: "dash",         label: "Dashboard Overview", icon: "fas fa-th-large" },
    { id: "monitor",      label: "Live Monitor",       icon: "fas fa-heartbeat" },
    { id: "search",       label: "Global Search",      icon: "fas fa-search" },
    
    { section: "Project Management" },
    { id: "submissions",  label: "Submissions Pipeline", icon: "fas fa-inbox", count: 27, cls: "a-np-d" },
    { id: "approval",     label: "Approval Desk",      icon: "fas fa-check-double", count: 7, cls: "a-np-r" },
    { id: "assignment",   label: "Assignment Hub",     icon: "fas fa-user-plus" },
    { id: "analytics",    label: "Project Analytics",  icon: "fas fa-chart-line" },
    
    { section: "User Management" },
    { id: "students",     label: "Student Directory",  icon: "fas fa-user-graduate" },
    { id: "faculty",      label: "Faculty Roster",     icon: "fas fa-user-tie" },
    { id: "workload",     label: "Workload Balance",   icon: "fas fa-weight-hanging" },
    { id: "mentorship",   label: "Mentorship Map",     icon: "fas fa-project-diagram" },
    
    { section: "Academic Control" },
    { id: "ideas",        label: "Idea Board",         icon: "fas fa-lightbulb" },
    { id: "peer-review",  label: "Peer Reviews",       icon: "fas fa-users-cog" },
    { id: "achievements", label: "Achievements",       icon: "fas fa-medal" },
    { id: "calendar",     label: "Global Calendar",    icon: "fas fa-calendar-alt" },
    { id: "leaderboard",  label: "Leaderboard Config", icon: "fas fa-trophy" },

    { section: "Communication" },
    { id: "notifications",label: "Push Notifications", icon: "fas fa-bell" },
    { id: "announce",     label: "Announcements",      icon: "fas fa-bullhorn" },
    { id: "templates",    label: "Email Templates",    icon: "fas fa-envelope-open-text" },
    
    { section: "System & Security" },
    { id: "security",     label: "Security Center",    icon: "fas fa-shield-alt" },
    { id: "logs",         label: "Activity Logs",      icon: "fas fa-history" },
    { id: "export",       label: "Export Center",      icon: "fas fa-file-export" },
    { id: "branding",     label: "Platform Branding",  icon: "fas fa-paint-brush" },
    { id: "settings",     label: "System Settings",    icon: "fas fa-cog" },
    { id: "logout",       label: "Secure Logout",      icon: "fas fa-power-off", cls: "a-np-r" },
  ];

  const renderContent = () => {
    switch (page) {
      case "dash": return <CommandCenter />;
      case "monitor": return <LiveMonitor />;
      case "search": return <GlobalSearch />;
      case "submissions": return <Submissions />;
      case "approval": return <ApprovalDesk />;
      case "assignment": return <AssignmentHub />;
      case "analytics": return <ProjectAnalytics />;
      case "students": return <StudentsList />;
      case "faculty": return <FacultyList />;
      case "workload": return <WorkloadBalance />;
      case "mentorship": return <MentorshipMap />;
      case "ideas": return <IdeaBoardAdmin />;
      case "peer-review": return <PeerReviewsAdmin />;
      case "achievements": return <AchievementsAdmin />;
      case "calendar": return <CalendarAdmin />;
      case "leaderboard": return <LeaderboardAdmin />;
      case "notifications": return <NotificationsAdmin />;
      case "announce": return <AnnouncementsAdmin />;
      case "templates": return <EmailTemplates />;
      case "security": return <SecurityCenter />;
      case "logs": return <ActivityLogs />;
      case "export": return <ExportCenter />;
      case "branding": return <Branding />;
      case "settings": return <SystemSettings />;
      default: return <CommandCenter />;
    }
  };

  if (!loaded) {
    return (
      <div className="a-loader">
        <div className="al-spin"></div>
        <div className="al-text">Initializing Command Center</div>
        <div className="al-sub">Securing Connection...</div>
      </div>
    );
  }

  return (
    <div className="admin-root">
      <div className="a-mesh"></div>
      
      {showLogout && <LogoutModal onClose={() => setShowLogout(false)} />}

      <aside className={`a-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="a-sb-logo" onClick={() => nav("dash")}>
          <i className="fas fa-shield-alt"></i> <span>ProjectHub Admin</span>
          <div className="a-sb-badge">v2.0</div>
        </div>
        
        <div className="a-sb-scroll">
          {navItems.map((item, idx) => {
            if (item.section) return <div key={idx} className="a-sb-sec">{item.section}</div>;
            return (
              <a key={idx} className={`a-ni ${page === item.id ? "active" : ""}`} onClick={() => nav(item.id as string)}>
                <i className={item.icon}></i> {item.label}
                {item.count ? <span className={`a-np ${item.cls}`}>{item.count}</span> : null}
              </a>
            );
          })}
        </div>
        
        <div className="a-sb-foot">
          <div className="a-ad-card">
            <div className="a-ad-av">AD</div>
            <div>
              <div className="a-ad-nm">System Admin</div>
              <div className="a-ad-rl">Root Privileges</div>
            </div>
            <i className="fas fa-chevron-up" style={{ marginLeft:"auto", color:"var(--dim)", fontSize:".7rem" }}></i>
          </div>
        </div>
      </aside>

      <header className={`a-topbar ${sidebarOpen ? "shifted" : ""}`}>
        <button className="a-ham" onClick={() => setSidebarOpen(!sidebarOpen)}><i className="fas fa-bars"></i></button>
        
        <div className="a-sw">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Global system search..." onClick={() => nav("search")} readOnly />
        </div>
        
        <div className="a-tr">
          <button className="a-ib" onClick={() => nav("notifications")}>
            <i className="fas fa-bell"></i>
            <div className="a-nd"></div>
          </button>
          <button className="a-ib" onClick={() => nav("settings")}><i className="fas fa-cog"></i></button>
        </div>
      </header>

      <main className={`a-main ${sidebarOpen ? "shifted" : ""}`} style={{ marginLeft: "var(--sw)", paddingTop: "calc(var(--nh) + 2rem)", padding: "calc(var(--nh) + 2rem) 2rem 2rem", transition: "margin .3s", minHeight: "100vh" }}>
        {renderContent()}
      </main>

      {sidebarOpen && <div className="a-mo" style={{ zIndex: 190 }} onClick={() => setSidebarOpen(false)}></div>}
    </div>
  );
}
