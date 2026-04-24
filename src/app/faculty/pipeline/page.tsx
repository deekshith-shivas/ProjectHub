"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const STAGES = ["Assigned", "Reviewing", "Revision", "Approved", "Published"];

const PROJECTS = [
  { id: 1, title: "AI Health Monitor", student: "Arjun S.", stage: "Assigned", priority: "High", time: "2h left" },
  { id: 2, title: "SafeDrive IoT", student: "Priya K.", stage: "Reviewing", priority: "Normal", time: "1d ago" },
  { id: 3, title: "EcoTrack App", student: "Rohan M.", stage: "Revision", priority: "Low", time: "3d ago" },
  { id: 4, title: "FinSecure Core", student: "Sneha P.", stage: "Approved", priority: "Normal", time: "Just now" },
  { id: 5, title: "AgroLink SaaS", student: "Vikas R.", stage: "Assigned", priority: "High", time: "5h left" },
];

export default function PipelinePage() {
  const [projects, setProjects] = useState(PROJECTS);

  const moveStage = (id: number, next: boolean) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        const curIdx = STAGES.indexOf(p.stage);
        const nextIdx = next ? Math.min(curIdx + 1, STAGES.length - 1) : Math.max(curIdx - 1, 0);
        return { ...p, stage: STAGES[nextIdx] };
      }
      return p;
    }));
  };

  return (
    <div className="p-8">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="page-title gradient-text">Review Pipeline</h1>
            <p className="text-muted-foreground mt-1">Manage project lifecycle with automated workflow stages.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">
              <i className="fas fa-filter mr-2"></i> Filter
            </button>
            <button className="px-4 py-2 bg-primary rounded-lg text-sm font-semibold hover:scale-105 transition-all shadow-lg shadow-primary/20">
              <i className="fas fa-check-double mr-2"></i> Bulk Approval
            </button>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 min-h-[70vh]">
          {STAGES.map((stage) => (
            <div key={stage} className="min-w-[320px] flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm tracking-widest uppercase text-muted-foreground">{stage}</h3>
                  <span className="bg-white/10 text-[10px] px-2 py-0.5 rounded-full">
                    {projects.filter(p => p.stage === stage).length}
                  </span>
                </div>
                <i className="fas fa-ellipsis-h text-muted-foreground cursor-pointer"></i>
              </div>

              <div className="flex-1 space-y-4 p-2 bg-white/[0.02] border border-white/5 rounded-2xl">
                {projects.filter(p => p.stage === stage).map((project) => (
                  <motion.div
                    layoutId={project.id.toString()}
                    key={project.id}
                    className="premium-card p-4 hover:shadow-xl transition-all group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-md ${project.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {project.priority}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono">{project.time}</span>
                    </div>
                    <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-xs text-muted-foreground mb-4">Student: {project.student}</p>
                    
                    <div className="flex justify-between items-center mt-4 pt-4 border-top border-white/5">
                      <button 
                        onClick={() => moveStage(project.id, false)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted-foreground"
                      >
                        <i className="fas fa-chevron-left"></i>
                      </button>
                      <button className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        View Details
                      </button>
                      <button 
                        onClick={() => moveStage(project.id, true)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted-foreground"
                      >
                        <i className="fas fa-chevron-right"></i>
                      </button>
                    </div>
                  </motion.div>
                ))}
                {projects.filter(p => p.stage === stage).length === 0 && (
                  <div className="h-32 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-xl opacity-20">
                    <i className="fas fa-inbox text-2xl mb-2"></i>
                    <span className="text-xs">Empty</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
