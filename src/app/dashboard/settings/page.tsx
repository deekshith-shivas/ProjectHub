"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Lock, 
  Bell, 
  Eye, 
  Save, 
  ShieldCheck, 
  CreditCard,
  Cloud,
  ChevronRight,
  Monitor,
  Moon,
  Sun,
  Palette,
  Check
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"account" | "security" | "notifications" | "appearance">("account");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<"glass" | "flat">("glass");
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    usn: "",
    bio: ""
  });

  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile({
          name: data.name || "",
          email: data.email || "",
          usn: data.usn || "",
          bio: data.bio || ""
        });
      }
    } catch {}
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      if (res.ok) toast.success("System preferences synchronized");
    } catch {
      toast.error("Failed to commit settings");
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { id: "account", label: "Account Configuration", icon: User },
    { id: "security", label: "Access & Primitive", icon: Lock },
    { id: "notifications", label: "Signal Center", icon: Bell },
    { id: "appearance", label: "Visual Interface", icon: Palette },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Control Center</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage your institutional identity and system primitives.</p>
        </div>
        <button 
          onClick={handleSave} 
          disabled={loading} 
          className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95 disabled:opacity-50"
        >
          <Save className="w-5 h-5" /> {loading ? "Syncing..." : "Commit changes"}
        </button>
      </section>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── Settings Sidebar ── */}
        <nav className="w-full lg:w-72 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${
                activeTab === item.id 
                  ? "bg-white border-slate-200 text-blue-600 shadow-md border" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg transition-colors ${activeTab === item.id ? "bg-blue-600 text-white" : "bg-white text-slate-400 group-hover:text-slate-600 border border-slate-200"}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold">{item.label}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === item.id ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:opacity-100"}`} />
            </button>
          ))}

          <div className="mt-8 p-6 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                   <ShieldCheck className="w-4 h-4 text-blue-400" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Security Index</span>
                </div>
                <div className="text-2xl font-black italic mb-1">Excellent</div>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">System architecture verified against institutional guidelines.</p>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          </div>
        </nav>

        {/* ── Main Panel ── */}
        <main className="flex-1 bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-slate-200/50">
           <AnimatePresence mode="wait">
              {activeTab === "account" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                   <div className="pb-10 border-b border-slate-100 flex flex-col md:flex-row md:items-center gap-8">
                      <div className="relative">
                         <div className="w-24 h-24 rounded-3xl bg-blue-600 text-white flex items-center justify-center text-4xl font-black shadow-2xl shadow-blue-600/20 italic">
                            {profile.name?.[0] || "?"}
                         </div>
                         <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-slate-100 text-blue-600 hover:scale-110 transition-transform">
                            <Monitor className="w-4 h-4" />
                         </button>
                      </div>
                      <div>
                         <h3 className="text-2xl font-black text-slate-900 tracking-tight">{profile.name || "Set Identity"}</h3>
                         <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Master Profile Configuration</p>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Primary Label</label>
                         <input 
                            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all" 
                            value={profile.name} 
                            onChange={e => setProfile({...profile, name: e.target.value})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Institutional USN</label>
                         <input 
                            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium opacity-50 cursor-not-allowed" 
                            value={profile.usn} 
                            disabled 
                         />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Sync Email</label>
                      <input 
                        className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium opacity-50 cursor-not-allowed" 
                        value={profile.email} 
                        disabled 
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Professional Abstract</label>
                      <textarea 
                        className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all min-h-[120px]" 
                        value={profile.bio} 
                        onChange={e => setProfile({...profile, bio: e.target.value})}
                      />
                   </div>
                </motion.div>
              )}

              {activeTab === "security" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-blue-600" /> Access & Primitive Security
                   </h3>
                   <div className="p-6 bg-slate-900 rounded-3xl text-white">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center"><Lock /></div>
                         <div>
                            <div className="text-lg font-black tracking-tight">Two-Factor Authentication</div>
                            <p className="text-xs text-slate-400 font-medium">Add an extra layer of structural integrity to your system.</p>
                         </div>
                         <button className="ml-auto px-4 py-2 bg-white text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all">Enable</button>
                      </div>
                   </div>

                   <div className="space-y-6 pt-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">System Password</label>
                         <input className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm" type="password" placeholder="••••••••" />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">New Prototype</label>
                           <input className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm" type="password" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Confirm Signal</label>
                           <input className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm" type="password" />
                        </div>
                      </div>
                   </div>
                </motion.div>
              )}

              {activeTab === "appearance" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                      <Palette className="w-5 h-5 text-blue-600" /> Visual Interface Customization
                   </h3>
                   
                   <div className="grid grid-cols-2 gap-6">
                      <button 
                        onClick={() => setTheme("glass")}
                        className={`p-6 rounded-3xl border-2 transition-all text-left group ${theme === "glass" ? "border-blue-500 bg-blue-50/20" : "border-slate-100 hover:border-slate-300"}`}
                      >
                         <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/20">
                            <Cloud className="w-5 h-5" />
                         </div>
                         <div className="font-black text-slate-900">Glassmorphism</div>
                         <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">Modern depth, vibrant blur effects, and dynamic shadows.</p>
                         {theme === "glass" && <div className="mt-4 flex items-center gap-2 text-blue-600 text-[10px] font-black uppercase tracking-widest"><Check className="w-3 h-3" /> Active Profile</div>}
                      </button>

                      <button 
                        onClick={() => setTheme("flat")}
                        className={`p-6 rounded-3xl border-2 transition-all text-left group ${theme === "flat" ? "border-blue-500 bg-blue-50/20" : "border-slate-100 hover:border-slate-300"}`}
                      >
                         <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg">
                            <Monitor className="w-5 h-5" />
                         </div>
                         <div className="font-black text-slate-900">High Contrast</div>
                         <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">Minimalist architecture, solid colors, and extreme clarity.</p>
                         {theme === "flat" && <div className="mt-4 flex items-center gap-2 text-blue-600 text-[10px] font-black uppercase tracking-widest"><Check className="w-3 h-3" /> Active Profile</div>}
                      </button>
                   </div>
                </motion.div>
              )}

              {activeTab === "notifications" && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight mb-8">Signal Center Configuration</h3>
                   {[
                     { l: "Faculty Review Signals", d: "Instantly notify when a faculty guide transmits a review log.", active: true },
                     { l: "Architectural Approval", d: "Broadcast signals when project status transitions to'Approved'.", active: true },
                     { l: "Global Announcements", d: "Institutional broadcasts and maintenance telemetry.", active: false },
                     { l: "Social Impact Alerts", d: "Notify when peer contributors engage with your works.", active: true },
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl group hover:bg-blue-50/50 transition-all">
                        <div className="max-w-[80%]">
                           <div className="font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight text-sm">{item.l}</div>
                           <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.d}</p>
                        </div>
                        <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${item.active ? "bg-blue-600" : "bg-slate-300"}`}>
                           <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${item.active ? "translate-x-6" : "translate-x-0"}`} />
                        </div>
                     </div>
                   ))}
                </motion.div>
              )}
           </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
