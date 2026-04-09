"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Users,
  Crown,
  Trash2,
  Loader2,
  X,
  UserPlus,
  FolderKanban,
  Shield,
  Briefcase,
} from "lucide-react";

/* ─── Types ─── */
interface StudentInfo {
  id: string;
  name: string;
  avatar: string;
  usn: string;
  department: string;
}

interface TeamMember {
  id: string;
  studentId: string;
  role: string;
  student: StudentInfo;
}

interface TeamData {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  leader: StudentInfo;
  members: TeamMember[];
  projects: { id: string; title: string; status: string }[];
  createdAt: string;
}

/* ─── Loading Skeleton ─── */
function TeamSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 animate-pulse space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-5 w-40 rounded-lg bg-white/[0.06]" />
        <div className="h-8 w-24 rounded-lg bg-white/[0.06]" />
      </div>
      <div className="h-3 w-64 rounded bg-white/[0.04]" />
      <div className="flex gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/[0.06]" />
            <div className="h-3 w-16 rounded bg-white/[0.04]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function TeamPage() {
  const [teams, setTeams] = useState<TeamData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Form state
  const [teamName, setTeamName] = useState("");
  const [teamDescription, setTeamDescription] = useState("");

  const fetchTeams = useCallback(async () => {
    try {
      const res = await fetch("/api/teams");
      if (res.ok) {
        const data = await res.json();
        setTeams(data);
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const handleCreateTeam = useCallback(async () => {
    if (!teamName.trim()) {
      setError("Team name is required");
      return;
    }
    setCreating(true);
    setError("");
    try {
      const res = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: teamName.trim(),
          description: teamDescription.trim(),
        }),
      });
      if (res.ok) {
        const newTeam = await res.json();
        setTeams((prev) => [newTeam, ...prev]);
        setShowCreateForm(false);
        setTeamName("");
        setTeamDescription("");
        // Re-fetch to get complete data with members
        fetchTeams();
      } else {
        const data = await res.json();
        setError(data.error || "Failed to create team");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setCreating(false);
    }
  }, [teamName, teamDescription, fetchTeams]);

  const handleDeleteTeam = useCallback(
    async (teamId: string) => {
      setDeleting(teamId);
      try {
        const res = await fetch(`/api/teams/${teamId}`, { method: "DELETE" });
        if (res.ok) {
          setTeams((prev) => prev.filter((t) => t.id !== teamId));
        }
      } catch {
        // Silently fail
      } finally {
        setDeleting(null);
      }
    },
    []
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Team Management</h1>
          <p className="text-sm text-white/40 mt-1">
            Create and manage your project teams
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300 self-start sm:self-auto"
        >
          {showCreateForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showCreateForm ? "Cancel" : "Create New Team"}
        </motion.button>
      </motion.div>

      {/* Create Team Form */}
      <AnimatePresence>
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-violet-400" />
                Create New Team
              </h2>

              {error && (
                <div className="rounded-lg p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Team Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g., CodeCrafters"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Description
                </label>
                <textarea
                  value={teamDescription}
                  onChange={(e) => setTeamDescription(e.target.value)}
                  placeholder="What is this team about?"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 resize-none"
                />
              </div>

              <button
                onClick={handleCreateTeam}
                disabled={creating}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300 disabled:opacity-50"
              >
                {creating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                Create Team
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teams Grid */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <TeamSkeleton key={i} />
          ))}
        </div>
      ) : teams.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AnimatePresence>
            {teams.map((team) => (
              <motion.div
                key={team.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-6 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base font-semibold text-white/90 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-violet-400" />
                      {team.name}
                    </h3>
                    {team.projects.length > 0 && (
                      <p className="text-xs text-white/30 mt-1 flex items-center gap-1">
                        <FolderKanban className="w-3 h-3" />
                        {team.projects.map((p) => p.title).join(", ")}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDeleteTeam(team.id)}
                    disabled={deleting === team.id}
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 disabled:opacity-50"
                    title="Dissolve Team"
                  >
                    {deleting === team.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {team.description && (
                  <p className="text-xs text-white/35 mb-4 leading-relaxed">
                    {team.description}
                  </p>
                )}

                {/* Members */}
                <div className="mt-auto pt-3 border-t border-white/[0.06]">
                  <p className="text-xs text-white/30 mb-3 font-medium">
                    Members ({team.members.length + 1})
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {/* Leader */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500/50 to-cyan-500/50 border border-white/[0.1] flex items-center justify-center text-[11px] font-bold text-white/80">
                          {team.leader.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <Crown className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <span className="text-[10px] text-amber-400/80 font-medium">
                        {team.leader.name.split(" ")[0]}
                      </span>
                    </div>
                    {/* Members */}
                    {team.members
                      .filter((m) => m.studentId !== team.leaderId)
                      .map((member) => (
                        <div key={member.id} className="flex flex-col items-center gap-1.5">
                          <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-[11px] font-bold text-white/50">
                            {member.student.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </div>
                          <span className="text-[10px] text-white/30">
                            {member.student.name.split(" ")[0]}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center"
        >
          <div className="relative mb-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <Users className="w-9 h-9 text-white/[0.15]" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 -z-10 w-20 h-20 rounded-2xl bg-violet-500/[0.05] blur-xl" />
          </div>
          <h3 className="text-lg font-semibold text-white/70 mb-2">
            No teams yet
          </h3>
          <p className="text-sm text-white/30 max-w-sm leading-relaxed mb-6">
            Create your first team to collaborate on projects with your batchmates.
          </p>
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCreateForm(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300"
          >
            <Plus className="w-4 h-4" />
            Create Your First Team
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
