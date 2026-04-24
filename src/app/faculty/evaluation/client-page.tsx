"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const CRITERIA = [
  { id: "innovation", label: "Innovation & Originality", icon: "fa-lightbulb", color: "#f59e0b" },
  { id: "implementation", label: "Technical Implementation", icon: "fa-code", color: "#3b82f6" },
  { id: "ui", label: "UI/UX & Accessibility", icon: "fa-palette", color: "#ec4899" },
  { id: "documentation", label: "Documentation & Presentation", icon: "fa-file-alt", color: "#10b981" },
];

const BADGES = [
  { id: "top_performer", label: "Top Performer", icon: "fa-award", color: "#facc15" },
  { id: "clean_code", label: "Clean Code", icon: "fa-sparkles", color: "#60a5fa" },
  { id: "ui_master", label: "UI Master", icon: "fa-magic", color: "#f472b6" },
  { id: "creative", label: "Creative Visionary", icon: "fa-brain", color: "#a78bfa" },
];

export default function EvaluationClient({ pendingProjects, initialId }: { pendingProjects: any[], initialId: string | null }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(initialId);
  const [scores, setScores] = useState<Record<string, number>>({
    innovation: 5,
    implementation: 5,
    ui: 5,
    documentation: 5
  });
  const [selectedBadges, setSelectedBadges] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState("Approved");
  const [loading, setLoading] = useState(false);

  const selectedProj = pendingProjects.find(p => p.id === selectedId) || null;

  const totalScore = useMemo(() => {
    const sum = Object.values(scores).reduce((a, b) => a + b, 0);
    return (sum / Object.keys(scores).length).toFixed(1);
  }, [scores]);

  const handleScoreChange = (id: string, val: number) => {
    setScores(prev => ({ ...prev, [id]: val }));
  };

  const toggleBadge = (id: string) => {
    setSelectedBadges(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (!selectedProj) return;
    setLoading(true);
    const res = await fetch("/api/evaluations", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        projectId: selectedProj.id, 
        status, 
        feedback, 
        grade: totalScore,
        scores,
        badges: selectedBadges
      })
    });
    setLoading(false);
    if (res.ok) {
      router.refresh();
      setFeedback("");
      setScores({ innovation: 5, implementation: 5, ui: 5, documentation: 5 });
      setSelectedBadges([]);
      const nextProj = pendingProjects.find(p => p.id !== selectedProj.id);
      setSelectedId(nextProj?.id || null);
    }
  };

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Evaluation Studio</span>
        </div>
        <h1 className="pg-title">Project Evaluation Studio 💎</h1>
        <p className="pg-sub">Precision assessment engine for academic excellence.</p>
      </div>

      <div className="g12">
        <div className="pcard overflow-hidden">
          <div className="pcard-head" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="pcard-title">Pending Submissions <span style={{ color: "var(--p2)", marginLeft: ".5rem" }}>{pendingProjects.length}</span></div>
          </div>
          <div className="sb-scroll" style={{ maxHeight: "calc(100vh - 350px)" }}>
            {pendingProjects.length === 0 ? (
              <div style={{ padding: "4rem 2rem", textAlign: "center", color: "var(--text3)" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <i className="fas fa-check-double" style={{ fontSize: "1.5rem", color: "#10b981" }}></i>
                </div>
                <div style={{ fontWeight: 700, fontSize: "1rem", color: "#fff" }}>Zero Backlog</div>
                <div style={{ fontSize: ".8rem", marginTop: ".5rem" }}>All assigned projects have been evaluated.</div>
              </div>
            ) : (
              pendingProjects.map((p) => (
                <div 
                  key={p.id} 
                  className={`feed-item`} 
                  style={{ 
                    padding: "1.2rem", cursor: "pointer", 
                    background: selectedId === p.id ? "rgba(99,102,241,0.08)" : "transparent",
                    borderLeft: selectedId === p.id ? "4px solid var(--primary)" : "4px solid transparent",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  }}
                  onClick={() => setSelectedId(p.id)}
                >
                  <div className="av" style={{ background: "var(--grad2)" }}>{p.student.name.split(" ").map((n: string) => n[0]).join("")}</div>
                  <div className="feed-content">
                    <div className="feed-text" style={{ fontWeight: 700, fontSize: ".9rem" }}>{p.title}</div>
                    <div className="feed-time">Student: {p.student.name}</div>
                  </div>
                  {selectedId === p.id && <i className="fas fa-chevron-right" style={{ fontSize: ".7rem", color: "var(--primary)" }}></i>}
                </div>
              ))
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedProj ? (
            <motion.div 
              key={selectedProj.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="pcard"
            >
              <div className="pcard-body" style={{ padding: "1.8rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                  <div>
                    <h2 style={{ fontSize: "1.6rem", fontWeight: 850, color: "#fff", letterSpacing: "-0.02em" }}>{selectedProj.title}</h2>
                    <p style={{ color: "var(--text3)", fontSize: ".9rem", marginTop: ".2rem" }}>By {selectedProj.student.name} • Final Year BCA</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "var(--primary)", lineHeight: 1 }}>{totalScore}</div>
                    <div style={{ fontSize: ".7rem", textTransform: "uppercase", fontWeight: 800, color: "var(--text3)", marginTop: ".3rem" }}>Auto-Grade</div>
                  </div>
                </div>

                <div className="g21" style={{ gap: "1.5rem" }}>
                  <div className="left-meta">
                    <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: "1.2rem", padding: "1.4rem", border: "1px solid var(--border)", marginBottom: "1.5rem" }}>
                      <h4 style={{ fontSize: ".8rem", fontWeight: 800, color: "var(--text3)", textTransform: "uppercase", marginBottom: "1rem" }}>Submission Intelligence</h4>
                      
                      <div className="a-fg" style={{ marginBottom: "1rem" }}>
                        <label style={{ fontSize: ".75rem", opacity: 0.6 }}>Tech Stack</label>
                        <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap", marginTop: ".4rem" }}>
                          {JSON.parse(selectedProj.techStack).map((t: string) => <span key={t} className="tag" style={{ fontSize: ".65rem", padding: "3px 10px" }}>{t}</span>)}
                        </div>
                      </div>

                      <div className="a-fg">
                        <label style={{ fontSize: ".75rem", opacity: 0.6 }}>Project Description</label>
                        <p style={{ fontSize: ".88rem", color: "var(--text2)", lineHeight: 1.6, marginTop: ".4rem" }}>{selectedProj.description}</p>
                      </div>

                      <div style={{ display: "flex", gap: ".8rem", marginTop: "1.5rem" }}>
                        {selectedProj.githubUrl && <a href={selectedProj.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }}><i className="fab fa-github"></i> Source</a>}
                        {selectedProj.liveUrl && <a href={selectedProj.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}><i className="fas fa-external-link-alt"></i> Live Beta</a>}
                      </div>
                    </div>

                    <div style={{ background: "rgba(99,102,241,0.05)", borderRadius: "1.2rem", padding: "1.4rem", border: "1px solid rgba(99,102,241,0.2)" }}>
                      <h4 style={{ fontSize: ".8rem", fontWeight: 800, color: "var(--primary)", textTransform: "uppercase", marginBottom: "1rem" }}>Performance Badges</h4>
                      <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
                        {BADGES.map(b => (
                          <div 
                            key={b.id} 
                            onClick={() => toggleBadge(b.id)}
                            style={{ 
                              padding: ".6rem .9rem", borderRadius: ".9rem", background: selectedBadges.includes(b.id) ? b.color : "rgba(255,255,255,0.05)",
                              color: selectedBadges.includes(b.id) ? "#000" : "var(--text3)", cursor: "pointer", transition: "all 0.3s",
                              display: "flex", alignItems: "center", gap: ".5rem", fontSize: ".75rem", fontWeight: 700
                            }}
                          >
                            <i className={`fas ${b.icon}`}></i> {b.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="right-controls">
                    <h4 style={{ fontSize: ".8rem", fontWeight: 800, color: "var(--text3)", textTransform: "uppercase", marginBottom: "1.5rem" }}>Scoring Matrix</h4>
                    {CRITERIA.map(c => (
                      <div key={c.id} style={{ marginBottom: "1.5rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".5rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
                            <i className={`fas ${c.icon}`} style={{ color: c.color, fontSize: ".9rem" }}></i>
                            <span style={{ fontSize: ".85rem", fontWeight: 700, color: "#fff" }}>{c.label}</span>
                          </div>
                          <span style={{ fontSize: ".9rem", fontWeight: 900, color: c.color }}>{scores[c.id]}/10</span>
                        </div>
                        <input 
                          type="range" min="0" max="10" step="0.5" 
                          value={scores[c.id]} 
                          onChange={(e) => handleScoreChange(c.id, parseFloat(e.target.value))}
                          style={{ width: "100%", accentColor: c.color }} 
                        />
                      </div>
                    ))}

                    <div style={{ height: "1px", background: "var(--border)", margin: "2rem 0" }}></div>

                    <div className="a-fg" style={{ marginBottom: "1.5rem" }}>
                      <label style={{ fontSize: ".8rem", fontWeight: 800, color: "var(--text3)", textTransform: "uppercase", display: "block", marginBottom: "1rem" }}>Expert Final Verdict</label>
                      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                        <select className="fsel" value={status} onChange={(e) => setStatus(e.target.value)} style={{ flex: 1, padding: "1rem", borderRadius: "1rem", background: "var(--bg1)", border: "1px solid var(--border)", color: "#fff", fontWeight: 700 }}>
                          <option value="Approved">Release as Approved</option>
                          <option value="Changes">Request Modifications</option>
                          <option value="Rejected">Flag as Rejected</option>
                        </select>
                      </div>
                      <textarea 
                        className="finput" 
                        style={{ width: "100%", height: "140px", padding: "1.2rem", borderRadius: "1.2rem", background: "var(--bg1)", border: "1px solid var(--border)", color: "#fff", fontSize: ".9rem", lineHeight: 1.6, resize: "none" }} 
                        placeholder="Provide deep, constructive feedback for the developer..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                      ></textarea>
                    </div>

                    <button 
                      className="btn btn-primary" 
                      style={{ width: "100%", padding: "1.2rem", borderRadius: "1.2rem", fontSize: "1rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", background: "var(--grad1)" }} 
                      onClick={handleSubmit} 
                      disabled={loading}
                    >
                      {loading ? <><i className="fas fa-spinner fa-spin"></i> Finalizing Assessment...</> : <><i className="fas fa-paper-plane" style={{ marginRight: ".6rem" }}></i> Publish Evaluation Results</>}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="pcard" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "600px" }}>
              <div style={{ textAlign: "center", opacity: 0.6 }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <i className="fas fa-vial" style={{ fontSize: "2rem", color: "var(--text3)" }}></i>
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#fff" }}>Ready to Evaluate</h3>
                <p style={{ fontSize: ".85rem", marginTop: ".5rem", maxWidth: "250px" }}>Select a project from the pending queue to begin the advanced assessment pipeline.</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

