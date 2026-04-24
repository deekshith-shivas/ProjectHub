"use client";

import { motion } from "framer-motion";

const PROGRESS_DATA = [
  { 
    date: "12 Apr, 2024", 
    type: "Sync", 
    title: "Version 2.4 Released", 
    desc: "Integrated Stripe API for payments and refactored auth middlware.", 
    status: "Success",
    contributor: "Arjun S."
  },
  { 
    date: "10 Apr, 2024", 
    type: "Feedback", 
    title: "Faculty Review: Modularity", 
    desc: "Prof. Suresh suggested using Hexagonal Architecture for the core logic.", 
    status: "Pending",
    contributor: "System"
  },
  { 
    date: "08 Apr, 2024", 
    type: "Update", 
    title: "Database Migration", 
    desc: "Switched from SQLite to PostgreSQL for production readiness.", 
    status: "Success",
    contributor: "Sneha P."
  },
  { 
    date: "05 Apr, 2024", 
    type: "Submission", 
    title: "Initial Prototype", 
    desc: "Baseline UI with mockup data and basic routing.", 
    status: "Approved",
    contributor: "Team"
  },
];

export default function StudentProgressPage() {
  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="page-title gradient-text">Student Progress Tracker</h1>
            <p className="text-muted-foreground mt-2">Deep-dive into project version history and contribution analysis.</p>
          </div>
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-[#050510] bg-primary/20 flex items-center justify-center font-bold text-xs">
                {String.fromCharCode(64 + i)}
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-[#050510] bg-white/5 flex items-center justify-center text-[10px] font-bold">+2</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-3 space-y-12 relative border-left border-white/5 ml-4 pl-8">
            <div className="absolute top-0 bottom-0 left-[2px] w-[1px] bg-gradient-to-b from-primary via-white/10 to-transparent"></div>
            
            {PROGRESS_DATA.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-1 w-6 h-6 rounded-full bg-[#050510] flex items-center justify-center border border-white/20">
                  <div className={`w-2 h-2 rounded-full ${item.status === 'Success' ? 'bg-emerald-500' : item.status === 'Pending' ? 'bg-amber-500' : 'bg-primary'}`}></div>
                </div>

                <div className="premium-card hover:bg-white/[0.04] transition-colors cursor-default">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.date} • {item.type}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${item.status === 'Success' ? 'text-emerald-400 bg-emerald-400/10' : 'text-amber-400 bg-amber-400/10'}`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-secondary-foreground leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex items-center gap-2 pt-4 border-top border-white/5">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[8px] font-bold">
                      {item.contributor.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <span className="text-[10px] font-semibold text-muted-foreground">Updated by {item.contributor}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="premium-card">
              <h4 className="font-bold mb-4">Contribution Mix</h4>
              <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden flex mb-2">
                <div className="h-full bg-primary" style={{ width: '45%' }}></div>
                <div className="h-full bg-cyan-400" style={{ width: '30%' }}></div>
                <div className="h-full bg-indigo-500" style={{ width: '25%' }}></div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-2"><i className="fas fa-circle text-primary"></i> Dev Ops</span>
                  <span>45%</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-2"><i className="fas fa-circle text-cyan-400"></i> Backend</span>
                  <span>30%</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-2"><i className="fas fa-circle text-indigo-500"></i> Frontend</span>
                  <span>25%</span>
                </div>
              </div>
            </div>

            <div className="premium-card bg-primary/5 border-primary/20">
              <h4 className="font-bold mb-2">Health Index</h4>
              <div className="text-4xl font-black text-primary">A+</div>
              <p className="text-[10px] text-muted-foreground mt-2">Consistent daily commits and rapid feedback addressing.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
