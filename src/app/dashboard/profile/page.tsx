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
  FolderKanban,
  Heart,
  Eye,
  Award,
  Sparkles,
  Loader2,
  MapPin,
  Users,
} from "lucide-react";

/* ─── Types ─── */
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
  createdAt: string;
}

interface DashboardStats {
  totalProjects: number;
  totalViews: number;
  totalLikes: number;
}

const DEPARTMENTS = ["BCA", "BBA", "BCom", "BSc", "BE", "ME", "BA", "BHM"];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

/* ─── Helper ─── */
function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function parseJsonArray(str: string): string[] {
  try { return JSON.parse(str); } catch { return []; }
}

/* ─── Skeleton ─── */
function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-5">
          <div className="w-24 h-24 rounded-2xl bg-white/[0.06]" />
          <div className="space-y-3 flex-1">
            <div className="h-6 w-48 rounded-lg bg-white/[0.06]" />
            <div className="h-4 w-64 rounded bg-white/[0.04]" />
            <div className="h-3 w-32 rounded bg-white/[0.04]" />
          </div>
        </div>
        <div className="h-3 w-full rounded-full bg-white/[0.04]" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="glass-card rounded-xl p-5 space-y-3">
            <div className="h-5 w-32 rounded-lg bg-white/[0.06]" />
            <div className="space-y-2">
              {[1, 2, 3].map((j) => (
                <div key={j} className="h-3 w-full rounded bg-white/[0.04]" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Profile Page ─── */
export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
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

  // Fetch profile and stats
  useEffect(() => {
    async function fetchData() {
      try {
        const [profileRes, statsRes] = await Promise.all([
          fetch("/api/profile"),
          fetch("/api/dashboard"),
        ]);
        if (profileRes.ok) {
          const data = await profileRes.json();
          setProfile(data);
          setEditForm({
            name: data.name,
            bio: data.bio || "",
            skills: parseJsonArray(data.skills).join(", "),
            department: data.department,
            year: data.year,
          });
        }
        if (statsRes.ok) {
          const data = await statsRes.json();
          setStats({
            totalProjects: data.totalProjects,
            totalViews: data.totalViews || 0,
            totalLikes: data.totalLikes || 0,
          });
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Save profile
  const handleSave = async () => {
    setSaving(true);
    try {
      const skillsArray = editForm.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editForm.name,
          bio: editForm.bio,
          skills: JSON.stringify(skillsArray),
          department: editForm.department,
          year: editForm.year,
        }),
      });
      if (res.ok) {
        const updated = await res.json();
        setProfile(updated);
        setEditing(false);
      }
    } catch { /* ignore */ } finally {
      setSaving(false);
    }
  };

  const skills = profile ? parseJsonArray(profile.skills) : [];
  const completion = profile?.profileCompleted ?? 0;

  if (loading) return <ProfileSkeleton />;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold text-white">My Profile</h1>
        <p className="text-sm text-white/40 mt-1">Manage your academic identity and public profile.</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card rounded-2xl p-6 relative overflow-hidden"
      >
        {/* Decorative gradients */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-violet-500/[0.06] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-cyan-500/[0.04] blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Avatar */}
            <div className="flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500/30 to-cyan-500/30 border border-white/[0.1] text-3xl font-bold text-white/80 shadow-xl shadow-violet-500/10 shrink-0">
              {profile ? getInitials(profile.name) : "?"}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-lg font-semibold text-white bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all"
                    placeholder="Full Name"
                  />
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-xl text-sm text-white/60 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-white/90">{profile?.name}</h2>
                  {profile?.bio && (
                    <p className="text-sm text-white/40 mt-1 leading-relaxed">{profile.bio}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-white/30">
                    {profile?.usn && (
                      <span className="inline-flex items-center gap-1">
                        <Hash className="w-3 h-3" />
                        {profile.usn}
                      </span>
                    )}
                    {profile?.email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {profile.email}
                      </span>
                    )}
                    {profile?.department && (
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {profile.department}
                      </span>
                    )}
                    {profile?.year && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {profile.year}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Edit / Save Buttons */}
            <div className="shrink-0">
              {editing ? (
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 disabled:opacity-50 transition-opacity"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Save
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEditing(false)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white/50 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.06] hover:text-white/70 transition-all"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white/50 bg-white/[0.04] border border-white/[0.08] hover:bg-violet-500/10 hover:text-violet-300 hover:border-violet-500/20 transition-all duration-200"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit Profile
                </motion.button>
              )}
            </div>
          </div>

          {/* Profile Completion */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-white/40">Profile Completion</span>
              <span className="text-xs font-semibold text-violet-400">{completion}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completion}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10">
                <Sparkles className="w-4 h-4 text-violet-400/60" />
              </div>
              <h3 className="text-sm font-semibold text-white/70">Skills</h3>
            </div>
            {!editing && skills.length === 0 && (
              <button onClick={() => setEditing(true)} className="text-[11px] text-violet-400/60 hover:text-violet-400 transition-colors">
                Add skills
              </button>
            )}
          </div>

          {editing ? (
            <div>
              <input
                type="text"
                value={editForm.skills}
                onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                placeholder="React, Node.js, Python, MongoDB..."
                className="w-full px-4 py-2.5 rounded-xl text-sm text-white/70 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all"
              />
              <p className="text-[10px] text-white/20 mt-1.5">Separate skills with commas</p>
            </div>
          ) : skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-500/8 text-violet-300/70 border border-violet-500/10 hover:border-violet-500/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-white/20 italic">No skills added yet.</p>
          )}

          {/* Department & Year (in editing mode) */}
          {editing && (
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div>
                <label className="text-[10px] font-medium text-white/30 uppercase tracking-wider mb-1.5 block">Department</label>
                <select
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/30 transition-all cursor-pointer appearance-none"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d} className="bg-[#0a0a1a]">{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-medium text-white/30 uppercase tracking-wider mb-1.5 block">Year</label>
                <select
                  value={editForm.year}
                  onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/30 transition-all cursor-pointer appearance-none"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y} className="bg-[#0a0a1a]">{y}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10">
              <Award className="w-4 h-4 text-cyan-400/60" />
            </div>
            <h3 className="text-sm font-semibold text-white/70">Stats</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <FolderKanban className="w-4 h-4 text-violet-400/50" />
                <span className="text-xs text-white/50">Total Projects</span>
              </div>
              <span className="text-sm font-bold text-white/70">{stats?.totalProjects ?? 0}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-pink-400/50" />
                <span className="text-xs text-white/50">Likes Received</span>
              </div>
              <span className="text-sm font-bold text-white/70">{stats?.totalLikes ?? 0}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <Eye className="w-4 h-4 text-cyan-400/50" />
                <span className="text-xs text-white/50">Total Views</span>
              </div>
              <span className="text-sm font-bold text-white/70">{stats?.totalViews ?? 0}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Academic Identity Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass-card rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10">
            <GraduationCap className="w-4 h-4 text-emerald-400/60" />
          </div>
          <h3 className="text-sm font-semibold text-white/70">Academic Identity</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: Building2, label: "Institution", value: profile?.institution || "—" },
            { icon: BookOpen, label: "Department", value: profile?.department || "—" },
            { icon: Calendar, label: "Year", value: profile?.year || "—" },
            { icon: Users, label: "Batch", value: profile?.batch || "—" },
          ].map((item, i) => (
            <div key={i} className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-1.5 mb-1">
                <item.icon className="w-3 h-3 text-white/20" />
                <span className="text-[10px] font-medium text-white/25 uppercase tracking-wider">{item.label}</span>
              </div>
              <p className="text-sm font-medium text-white/60">{item.value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
