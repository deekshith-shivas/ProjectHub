"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const Modal = ({ title, children, onClose }: any) => (
  <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
    <div className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
        <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-all"><i className="fas fa-times"></i></button>
      </div>
      <div className="max-h-[75vh] overflow-y-auto pr-2 custom-scrollbar">
        {children}
      </div>
    </div>
  </div>
);

const BADGES = [
  { id: "top_performer", label: "Top Performer", icon: "fa-award", color: "#facc15" },
  { id: "clean_code", label: "Clean Code", icon: "fa-sparkles", color: "#60a5fa" },
  { id: "ui_master", label: "UI Master", icon: "fa-magic", color: "#f472b6" },
  { id: "creative", label: "Creative Visionary", icon: "fa-brain", color: "#a78bfa" },
];

const CRITERIA = [
  { id: "innovation", label: "Innovation", icon: "fa-lightbulb", color: "#f59e0b" },
  { id: "implementation", label: "Code Logic", icon: "fa-code", color: "#3b82f6" },
  { id: "ui", label: "UI/UX Design", icon: "fa-palette", color: "#ec4899" },
  { id: "documentation", label: "Documentation", icon: "fa-file-alt", color: "#10b981" },
];

export default function FacultyDashboardClient({ assigned, reviewed, pending, approved, recentSubmissions, topStudents, allProjects = [], allStudents = [] }: any) {
  const router = useRouter();
  const [dateStr, setDateStr] = useState("");
  const [evalModal, setEvalModal] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openEvaluationModal = (project: any) => {
    setEvalModal(project);
  };

  const [scores, setScores] = useState<any>({ innovation: 5, implementation: 5, ui: 5, documentation: 5 });
  const [selectedBadges, setSelectedBadges] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");

  const totalScore = useMemo(() => {
    const sum = Object.values(scores).reduce((a: number, b: any) => a + (b as number), 0);
    return (sum / Object.keys(scores).length).toFixed(1);
  }, [scores]);

  const handleEvaluate = async (status: string, feedback: string) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/evaluations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          projectId: evalModal.id, 
          status, 
          feedback, 
          grade: totalScore,
          scores,
          badges: selectedBadges 
        }),
      });
      if (res.ok) {
        setEvalModal(null);
        setScores({ innovation: 5, implementation: 5, ui: 5, documentation: 5 });
        setSelectedBadges([]);
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    }
    setIsSubmitting(false);
  };

  useEffect(() => {
    const now = new Date();
    setDateStr(
      now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  // 1. Calculate Real Average Grade
  const avgMarks = useMemo(() => {
    const graded = allProjects.filter((p: any) => p.grade && p.grade > 0);
    if (graded.length === 0) return 0;
    const sum = graded.reduce((acc: number, p: any) => acc + parseFloat(p.grade), 0);
    return (sum / graded.length).toFixed(1);
  }, [allProjects]);

  // 2. Dynamic Line Chart (Project Trends)
  const lineData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = new Date().getMonth();
    const last6Months = months.slice(Math.max(0, currentMonth - 5), currentMonth + 1);
    
    const counts = last6Months.map((m, i) => {
      const monthIdx = currentMonth - (5 - i);
      return allProjects.filter((p: any) => new Date(p.createdAt).getMonth() === monthIdx).length;
    });

    return {
      labels: last6Months,
      datasets: [
        {
          label: "Projects Submitted",
          data: counts,
          borderColor: "#6366f1",
          backgroundColor: "rgba(99,102,241,0.08)",
          tension: 0.4,
          fill: true,
          pointBackgroundColor: "#6366f1",
          pointRadius: 4,
          borderWidth: 2,
        },
      ],
    };
  }, [allProjects]);

  // 3. Dynamic Bar Chart (Grade Distribution)
  const barData = useMemo(() => {
    const ranges = ["<5", "5-6", "6-7", "7-8", "8-9", "9-10"];
    const counts = [0, 0, 0, 0, 0, 0];
    allProjects.forEach((p: any) => {
      if (!p.grade) return;
      const val = parseFloat(p.grade);
      if (val < 5) counts[0]++;
      else if (val < 6) counts[1]++;
      else if (val < 7) counts[2]++;
      else if (val < 8) counts[3]++;
      else if (val < 9) counts[4]++;
      else counts[5]++;
    });

    return {
      labels: ranges,
      datasets: [{
        data: counts,
        backgroundColor: ["#f43f5e", "#f59e0b", "#eab308", "#3b82f6", "#8b5cf6", "#10b981"],
        borderRadius: 8,
      }]
    };
  }, [allProjects]);

  // 4. Dynamic Doughnut (Status Breakdown)
  const doughData = useMemo(() => {
    return {
      labels: ["Approved", "Pending", "Changes"],
      datasets: [
        {
          data: [approved, pending, reviewed - approved],
          backgroundColor: ["#10b981", "#f59e0b", "#6366f1"],
          borderColor: "rgba(255,255,255,0.1)",
          borderWidth: 2,
          hoverOffset: 6,
        },
      ],
    };
  }, [approved, pending, reviewed]);

  const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };

  return (
    <div className="page active" id="page-dashboard">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Dashboard</span>
        </div>
        <h1 className="pg-title">Faculty Performance Hub 👋</h1>
        <p className="pg-sub">Database Sync active — <span style={{ color: "var(--p2)" }}>{dateStr}</span></p>
      </div>

      <div className="stats-grid">
        <div className="stat-card" onClick={() => router.push("/faculty/assigned")}>
          <div className="sc-ambient" style={{ background: "var(--primary)" }}></div>
          <div className="sc-row1">
            <div className="sc-icon" style={{ background: "rgba(99,102,241,0.15)", color: "var(--primary)" }}><i className="fas fa-folder-open"></i></div>
          </div>
          <div className="sc-value">{assigned}</div>
          <div className="sc-label">Assigned Projects</div>
          <div className="sc-progress"><div className="sc-prog-fill" style={{ width: "100%", background: "var(--grad1)" }}></div></div>
        </div>
        <div className="stat-card">
          <div className="sc-ambient" style={{ background: "#10b981" }}></div>
          <div className="sc-row1">
            <div className="sc-icon" style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}><i className="fas fa-check-double"></i></div>
          </div>
          <div className="sc-value">{reviewed}</div>
          <div className="sc-label">Reviewed</div>
          <div className="sc-progress"><div className="sc-prog-fill" style={{ width: `${assigned > 0 ? (reviewed/assigned)*100 : 0}%`, background: "#10b981" }}></div></div>
        </div>
        <div className="stat-card">
          <div className="sc-ambient" style={{ background: "#f59e0b" }}></div>
          <div className="sc-row1">
            <div className="sc-icon" style={{ background: "rgba(245,158,11,0.12)", color: "#f59e0b" }}><i className="fas fa-hourglass-half"></i></div>
          </div>
          <div className="sc-value">{pending}</div>
          <div className="sc-label">Pending Reviews</div>
          <div className="sc-progress"><div className="sc-prog-fill" style={{ width: `${assigned > 0 ? (pending/assigned)*100 : 0}%`, background: "#f59e0b" }}></div></div>
        </div>
        <div className="stat-card">
          <div className="sc-ambient" style={{ background: "var(--accent)" }}></div>
          <div className="sc-row1">
            <div className="sc-icon" style={{ background: "rgba(0,229,160,0.15)", color: "var(--accent)" }}><i className="fas fa-star"></i></div>
            <div className="sc-val">{avgMarks}</div>
          </div>
          <div className="sc-row2">
            <div className="sc-label">Avg Marks</div>
          </div>
          <div className="sc-bar"><div className="sc-prog" style={{ width: `${(parseFloat(avgMarks as any)/10)*100}%`, background: "var(--accent)" }}></div></div>
        </div>
      </div>

      <div className="g21">
        <div className="pcard">
          <div className="pcard-head"><div className="pcard-title">Project Activity Trend</div></div>
          <div className="pcard-body"><div className="chart-wrap"><Line data={lineData} options={{...chartOptions, scales: { x: { grid: { display: false }, ticks: { color: 'var(--text-dim)' } }, y: { grid: { color: "rgba(0,0,0,0.03)" }, ticks: { color: 'var(--text-dim)' } }}}} /></div></div>
        </div>
        <div className="pcard">
          <div className="pcard-head">
            <div className="pcard-title">Review Queue</div>
            <span className="live-badge" style={{ color: "var(--primary)" }}><div className="live-dot" style={{ background: "var(--primary)" }}></div>Live</span>
          </div>
          <div style={{ padding: "0 1.4rem", maxHeight: "310px", overflowY: "auto" }}>
            {recentSubmissions && recentSubmissions.map((sub: any, i: number) => (
              <div key={i} className="feed-item" style={{ cursor: "pointer" }} onClick={() => openEvaluationModal(sub.project)}>
                <div className="feed-ico" style={{ background: ["Approved", "approved"].includes(sub.status) ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)" }}>
                  <i className={["Approved", "approved"].includes(sub.status) ? "fas fa-check" : "fas fa-hourglass-half"} style={{ fontSize: ".72rem", color: ["Approved", "approved"].includes(sub.status) ? "#10b981" : "#f59e0b" }}></i>
                </div>
                <div className="feed-content">
                  <div className="feed-text"><strong>{sub.project.title}</strong></div>
                  <div className="feed-time">Student: {sub.project.student.name} · {sub.status}</div>
                  <div style={{ display:"flex", gap:".4rem", marginTop:".3rem" }}>
                    {sub.project.liveUrl && <span style={{ fontSize:".55rem", border:"1px solid var(--green)", color:"var(--green)", padding:"1px 4px", borderRadius:"4px" }}><i className="fas fa-link"></i> Demo</span>}
                    {sub.project.githubUrl && <span style={{ fontSize:".55rem", border:"1px solid var(--primary)", color:"var(--primary)", padding:"1px 4px", borderRadius:"4px" }}><i className="fab fa-github"></i> Repo</span>}
                  </div>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px" }}>
                  <div className="hidden md:flex" style={{ gap: "5px" }}>
                    {(() => {
                      try {
                        return JSON.parse(sub.project.techStack || "[]").slice(0, 2).map((t: string) => <span key={t} className="tag" style={{ fontSize: ".6rem", opacity: 0.7 }}>{t}</span>);
                      } catch (e) { return null; }
                    })()}
                  </div>
                  <button className="btn btn-primary btn-sm" style={{ fontSize: ".7rem", padding: "4px 8px" }}>Review</button>
                </div>
              </div>
            ))}
            {(!recentSubmissions || recentSubmissions.length === 0) && (
              <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-dim)", fontSize: ".82rem" }}>No projects assigned for review.</div>
            )}
          </div>
        </div>
      </div>

      <div className="g21" style={{ marginTop: "1.4rem" }}>
        <div className="pcard">
          <div className="pcard-head"><div className="pcard-title">Score Distribution</div></div>
          <div className="pcard-body"><div className="chart-sm"><Bar data={barData} options={{...chartOptions, scales: { x: { grid: { display:false } } }}} /></div></div>
        </div>
        
        <div className="pcard">
          <div className="pcard-head"><div className="pcard-title">Overall System Status</div></div>
          <div className="pcard-body"><div className="chart-sm"><Doughnut data={doughData} options={{...chartOptions, cutout:"68%"}} /></div></div>
        </div>
      </div>
      {evalModal && (
        <Modal title="Performance Assessment" onClose={() => setEvalModal(null)}>
          <div className="a-form-content">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl mb-4">
              <div>
                <h4 className="font-bold text-slate-800 text-lg">{evalModal.title}</h4>
                <p className="text-sm text-slate-500">Candidate: {evalModal.student?.name || "Student"}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-indigo-600 leading-none">{totalScore || "0"}</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 mt-1">Calculated Grade</div>
              </div>
            </div>

            {/* Submission Resources */}
            <div className="p-4 bg-indigo-50/50 border border-indigo-100/50 rounded-2xl mb-6">
              <h5 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3">Academic Resources</h5>
              <div className="flex flex-wrap gap-3">
                {evalModal.liveUrl ? (
                  <a href={evalModal.liveUrl} target="_blank" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 no-underline">
                    <i className="fas fa-external-link-alt"></i> Launch Live Demo
                  </a>
                ) : (
                  <div className="px-4 py-2 bg-slate-200 text-slate-400 rounded-xl text-xs font-bold grayscale">No Demo Provided</div>
                ) }
                {evalModal.githubUrl && (
                  <a href={evalModal.githubUrl} target="_blank" className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-black transition-all shadow-md shadow-slate-200 no-underline">
                    <i className="fab fa-github"></i> View Repository
                  </a>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-5">
                <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest">Scoring Metrics</h5>
                {CRITERIA.map(c => (
                  <div key={c.id}>
                    <div className="flex justify-between text-xs font-bold mb-2">
                      <span className="text-slate-600 flex items-center gap-2"><i className={`fas ${c.icon}`} style={{color: c.color}}></i> {c.label}</span>
                      <span style={{color: c.color}}>{scores[c.id]}/10</span>
                    </div>
                    <input 
                      type="range" min="0" max="10" step="0.5" 
                      value={scores[c.id]} 
                      onChange={(e) => setScores({...scores, [c.id]: parseFloat(e.target.value)})}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                      style={{ accentColor: c.color }}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-5">
                <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest">Performance Badges</h5>
                <div className="flex flex-wrap gap-2">
                  {BADGES.map(b => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBadges(p => p.includes(b.id) ? p.filter(x => x !== b.id) : [...p, b.id])}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedBadges.includes(b.id) 
                        ? "text-white shadow-lg" 
                        : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                      }`}
                      style={{ 
                        backgroundColor: selectedBadges.includes(b.id) ? b.color : undefined,
                        border: selectedBadges.includes(b.id) ? `1px solid ${b.color}` : "1px solid transparent"
                      }}
                    >
                      <i className={`fas ${b.icon}`}></i> {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest">Faculty Feedback</h5>
              <textarea 
                id="eval-feedback"
                placeholder="Share your expert insights on this project..." 
                className="w-full p-4 bg-slate-50 border-none rounded-2xl text-slate-700 text-sm min-h-[120px] focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>

            <div className="flex gap-4 mt-8">
              <button 
                className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-xl shadow-slate-200"
                onClick={() => handleEvaluate("Approved", feedback)}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Finalizing..." : "Approve Submission"}
              </button>
              <button 
                className="px-6 py-4 bg-white text-rose-500 border-2 border-rose-100 rounded-2xl font-bold hover:bg-rose-50 transition-all"
                onClick={() => handleEvaluate("Rejected", feedback)}
                disabled={isSubmitting}
              >
                Reject
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
