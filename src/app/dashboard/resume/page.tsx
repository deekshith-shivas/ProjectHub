"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Printer, GraduationCap, Briefcase, Medal, Code2, RefreshCw, Hash } from "lucide-react";
import "../dashboard.css";

export default function ResumePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/resume").then(r => r.ok && r.json()).then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handlePrint = async () => {
    try {
      await fetch("/api/resume", { method: "POST" }); // Log export event
    } catch {}
    window.print();
  };

  if (loading) {
    return (
      <div className="ds-container flex items-center justify-center h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full" />
      </div>
    );
  }

  if (!data || !data.personal) {
    return (
      <div className="ds-container">
        <div className="ds-card p-12 text-center">
            <h4 className="text-xl font-black text-slate-300">Identity Data Unavailable</h4>
            <p className="text-sm text-slate-400 mt-2">Please ensure your institutional profile is complete before generating a dossier.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="ds-container pb-24">
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body * { visibility: hidden; }
          #resume-print-area, #resume-print-area * { visibility: visible; }
          #resume-print-area { position: absolute; left: 0; top: 0; width: 100%; color: black !important; background: white !important; padding: 20px; }
          .no-print { display: none !important; }
        }
      `}} />

      {/* HEADER */}
      <div className="ds-header no-print">
        <div>
          <div className="ds-breadcrumb">
             <span>Identity</span> <span className="opacity-30">/</span> <span>Dossier Builder</span>
          </div>
          <h1 className="ds-title flex items-center gap-3">
             <FileText className="w-10 h-10 text-blue-600" /> Resume Studio
          </h1>
          <p className="ds-subtitle">Section 15: Auto-generated professional dossier synthesized from your verified academic records.</p>
        </div>
        <button onClick={handlePrint} className="ds-btn ds-btn-p py-4 px-8 shadow-xl shadow-blue-600/20 active:scale-95 transition-all">
          <Printer className="w-5 h-5" /> Export Portfolio
        </button>
      </div>

      <div className="flex justify-center pb-20 no-print">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] shadow-2xl overflow-hidden border border-slate-100"
          style={{ width: "210mm", minHeight: "297mm", color: "#1e293b" }} 
          id="resume-print-area"
        >
          {/* Resume Header */}
          <header className="bg-slate-50 p-12 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">
                {data.personal.name.toUpperCase()}
              </h1>
              <p className="text-lg font-bold text-blue-600 mb-4">{data.personal.department} • {data.personal.year}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-black uppercase tracking-widest text-slate-400">
                <span className="flex items-center gap-2"><Hash className="w-4 h-4" /> {data.personal.usn}</span>
                <span className="flex items-center gap-2">🎓 {data.personal.institution}</span>
                <span className="flex items-center gap-2">✉️ {data.personal.email}</span>
              </div>
            </div>
            {data.achievements.badges.length > 0 && (
              <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm text-center min-w-[140px]">
                <Medal className="w-8 h-8 mx-auto text-amber-500 mb-2" />
                <div className="text-2xl font-black text-slate-900 tracking-tighter">{data.achievements.points}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{data.achievements.level}</div>
              </div>
            )}
          </header>

          <div className="p-12 space-y-12">
            {/* Summary */}
            {data.personal.bio && (
              <section>
                <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-blue-600" /> Professional Summary
                </h2>
                <p className="text-slate-600 leading-relaxed font-medium">{data.personal.bio}</p>
              </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
              <section>
                <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-blue-600" /> Skill Matrix
                </h2>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((s: string, i: number) => (
                    <span key={i} className="bg-slate-50 text-slate-700 border border-slate-100 px-4 py-1.5 text-xs rounded-xl font-black uppercase tracking-widest">
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            <section>
              <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] border-b-2 border-slate-100 pb-3 mb-8 flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-blue-600" /> Verified Projects
              </h2>
              <div className="space-y-10">
                {data.projects.length === 0 ? (
                  <p className="text-slate-400 italic font-medium">No verified projects found in repository.</p>
                ) : (
                  data.projects.map((p: any) => (
                    <div key={p.id} className="group">
                      <div className="flex justify-between items-baseline mb-2">
                        <h3 className="text-lg font-black text-slate-900 tracking-tight">{p.title}</h3>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(p.createdAt).getFullYear()}</span>
                      </div>
                      
                      <p className="text-slate-600 mb-4 leading-relaxed font-medium">
                        {p.aiSummary || p.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {p.techStack.map((t: string, i: number) => (
                          <span key={i} className="text-[9px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded-md border border-blue-100">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3">
                <Medal className="w-5 h-5 text-blue-600" /> Performance Highlights
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                    <span>Validated as <strong>{data.achievements.level}</strong> with <strong>{data.achievements.points}</strong> reputation points.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                    <span>Successfully executed and archived <strong>{data.achievements.totalProjects}</strong> verified projects.</span>
                </li>
                {data.achievements.badges.slice(0, 3).map((b: any, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                    <span>Recipient of the <strong>{b.name}</strong> institutional merit badge.</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
