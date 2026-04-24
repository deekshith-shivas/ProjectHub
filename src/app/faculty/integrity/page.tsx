"use client";

import { motion } from "framer-motion";

const FLAGGED_CASES = [
  { id: 1, title: "FinSecure Core", student: "Sneha P.", match: "84%", source: "GitHub Repo (2022)", risk: "Critical" },
  { id: 2, title: "AgroLink SaaS", student: "Vikas R.", match: "42%", source: "Past Batch #2023", risk: "Medium" },
  { id: 3, title: "HealthTrack", student: "Rahul M.", match: "15%", source: "Common Libraries", risk: "Low" },
];

export default function AcademicIntegrityPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="page-title gradient-text text-red-500">Academic Integrity Center</h1>
            <p className="text-muted-foreground mt-1">AI-powered theft detection and evaluation audit logs.</p>
          </div>
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3">
              <i className="fas fa-shield-virus text-red-500"></i>
              <div>
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Severe Violations</div>
                <div className="text-lg font-bold">04</div>
              </div>
            </div>
            <button className="px-6 py-2 bg-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all text-sm">
              <i className="fas fa-search-plus mr-2"></i> Deep Scan All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <i className="fas fa-flag text-red-400"></i> High-Risk Queue
            </h3>
            {FLAGGED_CASES.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="premium-card group border-l-4 border-l-transparent hover:border-l-red-500 transition-all"
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 rounded-xl bg-white/5 flex flex-col items-center justify-center border border-white/5">
                      <span className="text-xl font-black text-red-500">{item.match}</span>
                      <span className="text-[8px] uppercase tracking-tighter text-muted-foreground">Match</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mb-3">{item.student} • Source: {item.source}</p>
                      <div className="flex gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded font-black uppercase ${item.risk === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-500'}`}>
                          {item.risk} Risk
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-muted-foreground">Suspicious Logic Flow</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-all">View Report</button>
                    <button className="px-4 py-1.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg text-xs font-bold transition-all">Summon Student</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="premium-card">
              <h3 className="font-bold mb-6 flex items-center gap-2">
                <i className="fas fa-history text-cyan-400"></i> Audit Logs
              </h3>
              <div className="space-y-4">
                {[
                  "Prof S. reviewed 'EcoTrack' @ 10:22 AM",
                  "Auto-Scan completed for Batch 2024",
                  "Admin manually overrode Mark Dispute #29",
                  "Login attempt from unknown IP: 192.168.1.1"
                ].map((log, i) => (
                  <div key={i} className="text-[11px] p-2 rounded bg-white/[0.02] border-left border-primary/30">
                    <span className="text-muted-foreground block text-[9px] mb-1 italic">30 mins ago</span>
                    <span className="text-secondary-foreground">{log}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="premium-card bg-indigo-500/10 border-indigo-500/20">
              <h4 className="font-bold mb-4">Neural Fingerprinting</h4>
              <p className="text-[10px] text-indigo-300 leading-relaxed">
                Our AI analyzes coding fingerprints (style, indentation, logic patterns) to detect collusion between teammates or across batches.
              </p>
              <div className="mt-4 p-3 rounded-lg bg-black/30 flex items-center gap-3">
                <i className="fas fa-microchip text-indigo-400 animate-pulse"></i>
                <span className="text-[10px] font-bold">Scanning Code DNA...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
