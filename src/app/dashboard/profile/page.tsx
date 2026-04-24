"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Hash,
  Building2,
  GraduationCap,
  Calendar,
  BookOpen,
  Edit3,
  Save,
  X,
  Award,
  Sparkles,
  Loader2,
  MapPin,
  ShieldCheck,
  Zap,
  Github,
  Linkedin,
  Globe,
  Briefcase
} from "lucide-react";
import { toast } from "sonner";

interface ProfileData {
  id: string;
  name: string;
  email: string;
  usn: string;
  department: string;
  year: string;
  semester: string;
  batch: string;
  institution: string;
  bio: string;
  skills: string;
  profileCompleted: number;
  avatar: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    bio: "",
    skills: "",
    department: "",
    year: "",
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          setProfile(data);
          setEditForm({
            name: data.name || "",
            bio: data.bio || "",
            skills: Array.isArray(JSON.parse(data.skills || "[]")) ? JSON.parse(data.skills).join(", ") : "",
            department: data.department || "",
            year: data.year || "",
          });
        }
      } catch {
        toast.error("Failed to sync dossier");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const skillsArray = editForm.skills.split(",").map((s) => s.trim()).filter(Boolean);
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editForm,
          skills: JSON.stringify(skillsArray),
        }),
      });
      if (res.ok) {
        setProfile(await res.json());
        setEditing(false);
        toast.success("Dossier updated successfully");
      }
    } catch {
      toast.error("Failed to commit changes");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-48 bg-slate-200 rounded-3xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="md:col-span-2 h-96 bg-slate-200 rounded-2xl"></div>
           <div className="h-96 bg-slate-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  const completion = profile?.profileCompleted ?? 0;
  
  const skills = (() => {
    try {
      return profile?.skills ? JSON.parse(profile.skills) : [];
    } catch {
      return [];
    }
  })();

  return (
    <div className="space-y-8 pb-12">
      {/* ── Premium Profile Header ── */}
      <section className="relative h-64 md:h-80 rounded-[2.5rem] overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pb-20">
           <div className="relative mb-4">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] bg-white p-1 shadow-2xl">
                 <div className="w-full h-full rounded-[1.8rem] bg-blue-600 flex items-center justify-center text-white text-3xl md:text-5xl font-black italic">
                   {profile?.name?.[0] || "U"}
                 </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-2xl border-4 border-slate-950 flex items-center justify-center text-white shadow-lg">
                 <ShieldCheck className="w-5 h-5" />
              </div>
           </div>
           <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight">{profile?.name}</h1>
           <p className="text-blue-200/60 font-medium text-sm md:text-md mt-1 italic tracking-widest uppercase">Verified Institutional Contributor</p>
        </div>
        
        <div className="absolute top-6 right-6 flex gap-2">
           {!editing ? (
             <button 
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-xs font-black text-white hover:bg-white/20 transition-all uppercase tracking-widest"
             >
               Refine Identity
             </button>
           ) : (
             <div className="flex gap-2">
               <button onClick={() => setEditing(false)} className="px-4 py-2 bg-white text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100">Cancel</button>
               <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-600/40">
                 {saving ? "Deploying..." : "Commit Changes"}
               </button>
             </div>
           )}
        </div>
      </section>

      {/* ── Main Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 -mt-20 relative z-10 px-4 md:px-12">
        {/* Left: About & Experience */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/40">
              <div className="flex items-center gap-2 mb-6 text-slate-400">
                 <Briefcase className="w-4 h-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Professional Abstract</span>
              </div>
              {editing ? (
                <textarea 
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all min-h-[150px]"
                  value={editForm.bio}
                  onChange={e => setEditForm({...editForm, bio: e.target.value})}
                />
              ) : (
                <p className="text-slate-600 leading-relaxed font-medium">
                  {profile?.bio || "No professional abstract defined. Refining your dossier increases visibility among faculty scouts."}
                </p>
              )}
           </div>

           <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/40">
              <div className="flex items-center gap-2 mb-8 text-slate-400">
                 <Zap className="w-4 h-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Technological Matrix</span>
              </div>
              {editing ? (
                <input 
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 mb-4"
                  placeholder="React, Next.js, TypeScript..."
                  value={editForm.skills}
                  onChange={e => setEditForm({...editForm, skills: e.target.value})}
                />
              ) : (
                <div className="flex flex-wrap gap-3">
                  {skills.length > 0 ? (
                    skills.map((s: string, i: number) => (
                      <span key={i} className="px-5 py-2.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-blue-100">
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm font-medium">Define your skill matrix to optimize project matching.</span>
                  )}
                </div>
              )}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Globe className="w-4 h-4" /> Connectivity
                 </h4>
                 <div className="space-y-4">
                    <div className="flex items-center gap-4 text-slate-600 font-bold text-sm hover:text-blue-600 cursor-pointer transition-colors group">
                       <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600"><Github className="w-4 h-4" /></div>
                       github.com/identity_matrix
                    </div>
                    <div className="flex items-center gap-4 text-slate-600 font-bold text-sm hover:text-blue-600 cursor-pointer transition-colors group">
                       <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600"><Linkedin className="w-4 h-4" /></div>
                       linkedin.com/in/scout_professional
                    </div>
                 </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Award className="w-4 h-4" /> Credentials
                 </h4>
                 <div className="flex gap-4">
                    <div className="w-12 h-12 bg-amber-50 rounded-xl border border-amber-100 flex items-center justify-center shadow-lg shadow-amber-500/10" title="Top 1% Contributor">
                       <Award className="w-6 h-6 text-amber-500" />
                    </div>
                    <div className="w-12 h-12 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-center shadow-lg shadow-blue-500/10" title="System Architect Verified">
                       <ShieldCheck className="w-6 h-6 text-blue-600" />
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Insights & Progress */}
        <div className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 text-white">
              <div className="text-[10px] font-black uppercase text-blue-400 tracking-widest mb-6">Dossier Health Index</div>
              <div className="flex flex-col items-center">
                 <div className="relative w-40 h-40 mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                       <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
                       <motion.circle 
                        cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                        strokeDasharray="440" 
                        strokeDashoffset={440 - (440 * completion) / 100}
                        strokeLinecap="round"
                        className="text-blue-600"
                        initial={{ strokeDashoffset: 440 }}
                        animate={{ strokeDashoffset: 440 - (440 * completion) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                       />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                       <span className="text-4xl font-black italic">{completion}%</span>
                       <span className="text-[10px] font-black uppercase text-slate-500">Stability</span>
                    </div>
                 </div>
                 <p className="text-xs text-slate-400 text-center font-medium leading-relaxed uppercase tracking-wide">
                    {completion < 100 ? "Refine your 'Bio' and 'Experience' parameters to reach 100% stability index." : "Optimal dossier stability achieved."}
                 </p>
              </div>
           </div>

           <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                 <GraduationCap className="w-4 h-4" /> Institutional Data
              </h3>
              <div className="space-y-6">
                {[
                  { icon: Hash, label: "Registry No.", value: profile?.usn },
                  { icon: BookOpen, label: "Specialization", value: profile?.department },
                  { icon: Calendar, label: "Current Cycle", value: profile?.year },
                  { icon: Building2, label: "Organization", value: profile?.institution },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">{item.label}</div>
                      <div className="text-sm font-black text-slate-900 leading-none">{item.value || "—"}</div>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
