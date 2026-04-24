"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  Plus, 
  MoreVertical, 
  X,
  UserPlus,
  Mail,
  Shield,
  Layers,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner";

interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  role: string;
}

interface Team {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  projectCount: number;
  members: TeamMember[];
}

export default function TeamManagementPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newTeamName, setNewTeamName] = useState("");
  const [memberEmails, setMemberEmails] = useState<string[]>([]);
  const [currentEmail, setCurrentEmail] = useState("");

  const fetchTeams = useCallback(async () => {
    try {
      const res = await fetch("/api/teams");
      if (res.ok) setTeams(await res.json());
    } catch {
      toast.error("Failed to sync team registry");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const handleAddMember = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentEmail) {
      if (!memberEmails.includes(currentEmail)) {
        setMemberEmails([...memberEmails, currentEmail]);
      }
      setCurrentEmail("");
    }
  };

  const createTeam = async () => {
    if (!newTeamName) return toast.error("Team name required");
    try {
      const res = await fetch("/api/teams", {
        method: "POST",
        body: JSON.stringify({ name: newTeamName, memberEmails })
      });
      if (res.ok) {
        toast.success("Squad assembled successfully");
        setCreateModalOpen(false);
        setNewTeamName("");
        setMemberEmails([]);
        fetchTeams();
      }
    } catch {
      toast.error("Deployment failed");
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Team Management</h1>
          <p className="text-slate-500 mt-1 font-medium">Collaborate and manage your project workgroups.</p>
        </div>
        <button 
          onClick={() => setCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          <Plus className="w-5 h-5" /> Assemble New Team
        </button>
      </section>

      {/* ── Grid ── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 bg-slate-200 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : teams.length === 0 ? (
        <div className="p-20 text-center bg-white border border-slate-200 border-dashed rounded-3xl">
          <Users className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800">No teams yet</h3>
          <p className="text-slate-500 text-sm mt-1 mb-6">Create a squad to start collaborating on complex systems.</p>
          <button onClick={() => setCreateModalOpen(true)} className="text-blue-600 font-bold hover:underline">
            Assemble Team Now →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team, i) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden flex flex-col"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                  <Users className="w-6 h-6" />
                </div>
                <button className="text-slate-300 hover:text-slate-600 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                  {team.name}
                </h3>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-tight">
                    <Users className="w-3.5 h-3.5" /> {team.memberCount} Members
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-tight">
                    <Layers className="w-3.5 h-3.5" /> {team.projectCount} Projects
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex -space-x-3 overflow-hidden">
                  {team.members?.slice(0, 4).map((member, idx) => (
                    <div 
                      key={member.id} 
                      className="inline-block h-8 w-8 rounded-lg ring-2 ring-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-600 uppercase"
                      title={member.name}
                    >
                      {member.name?.[0] || 'U'}
                    </div>
                  ))}
                  {(team.memberCount || 0) > 4 && (
                    <div className="inline-block h-8 w-8 rounded-lg ring-2 ring-white bg-blue-50 flex items-center justify-center text-[10px] font-black text-blue-600">
                      +{(team.memberCount || 0) - 4}
                    </div>
                  )}
                </div>
                <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ── Create Team Modal ── */}
      <AnimatePresence>
        {createModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCreateModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Assemble Squad</h3>
                  <button onClick={() => setCreateModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Squad Label</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Project Alpha-X"
                      value={newTeamName}
                      onChange={e => setNewTeamName(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-2xl text-sm font-medium focus:bg-white focus:border-blue-500 transition-all outline-none border"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Member Matrix (Press Enter to add)</label>
                    <div className="space-y-3">
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="email" 
                          placeholder="collaborator@vimtech.edu"
                          value={currentEmail}
                          onChange={e => setCurrentEmail(e.target.value)}
                          onKeyDown={handleAddMember}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border-transparent rounded-2xl text-sm font-medium focus:bg-white focus:border-blue-500 transition-all outline-none border"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {memberEmails.map((email) => (
                          <div key={email} className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold border border-blue-100">
                            {email}
                            <button onClick={() => setMemberEmails(memberEmails.filter(e => e !== email))}>
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setCreateModalOpen(false)}
                  className="flex-1 py-3 bg-white border border-slate-200 text-slate-500 rounded-xl text-sm font-bold hover:bg-slate-100 transition-all"
                >
                  Abort
                </button>
                <button 
                  onClick={createTeam}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
                >
                  Initialize Squad
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
