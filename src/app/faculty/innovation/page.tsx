"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const INNOVATIONS = [
  { id: 1, title: "Quantum-Resistant Ledger", student: "Aarav Gupta", innovation: 98, tags: ["Patent Ready", "Deep Tech"], status: "Reviewing" },
  { id: 2, title: "Solar-Powered Water Purifier", student: "Ishani S.", innovation: 94, tags: ["Eco-Social", "Hardware"], status: "Published" },
  { id: 3, title: "Edge AI for Rural Health", student: "Karthik R.", innovation: 89, tags: ["Social Impact", "Edge AI"], status: "Research Track" },
  { id: 4, title: "Zero-Knowledge Voting", student: "Ananya M.", innovation: 92, tags: ["Cryptography", "Web3"], status: "Reviewing" },
];

export default function InnovationTrackerPage() {
  const [filter, setFilter] = useState("All");

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h1 className="page-title gradient-text inline-block">Innovation Tracker</h1>
            <p className="text-muted-foreground mt-2">Discover "Patent-Ready" and "Publishable" work among student projects.</p>
          </div>
          <div className="p-1 bg-white/5 rounded-xl border border-white/5 flex gap-2">
            {["All", "Deep Tech", "Social Impact", "Hardware"].map(tag => (
              <button 
                key={tag} 
                onClick={() => setFilter(tag)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter === tag ? 'bg-primary text-white' : 'text-muted-foreground hover:text-white'}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {INNOVATIONS.filter(item => filter === "All" || item.tags.includes(filter)).map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="premium-card group hover:translate-x-2 transition-transform"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                      <span className="text-[10px] uppercase font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {item.innovation}% Innovation
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">By {item.student} • Submitted 2 days ago</p>
                    <div className="flex gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase font-bold text-muted-foreground mb-4 tracking-widest">{item.status}</div>
                    <button className="px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-2 ml-auto">
                      <i className="fas fa-file-export"></i> Recommend for IP
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="premium-card bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white text-xl shadow-lg shadow-amber-500/30">
                  <i className="fas fa-crown"></i>
                </div>
                <h3 className="font-bold text-lg">Top Potential</h3>
              </div>
              <p className="text-sm text-secondary-foreground leading-relaxed mb-6">
                Students in your department are showing a <strong>24% increase</strong> in Hardware innovations this semester compared to 2023.
              </p>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-black/20 flex items-center gap-3">
                  <i className="fas fa-microchip text-blue-400"></i>
                  <span className="text-xs font-semibold">Embedded Systems Trend</span>
                </div>
                <div className="p-3 rounded-lg bg-black/20 flex items-center gap-3">
                  <i className="fas fa-dna text-pink-400"></i>
                  <span className="text-xs font-semibold">Bio-Tech Integration</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="premium-card">
              <h3 className="font-bold mb-4">Institutional IP Goals</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-primary animate-pulse-glow"></div>
                </div>
                <span className="text-xs font-bold text-primary">8/12</span>
              </div>
              <p className="text-[10px] text-muted-foreground">You are 4 recommendations away from meeting the department's "Innovation Catalyst" milestone.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
