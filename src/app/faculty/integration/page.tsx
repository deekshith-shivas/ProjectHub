"use client";

import { motion } from "framer-motion";

const INTEGRATIONS = [
  { name: "GitHub Enterprise", status: "Connected", icon: "fa-github", color: "#f0f0f5", desc: "Auto-sync repos & commits" },
  { name: "Google Drive", status: "Connected", icon: "fa-google-drive", color: "#34a853", desc: "Project documentation storage" },
  { name: "IEEE Xplore API", status: "Disconnected", icon: "fa-book", color: "#00629b", desc: "Verification against papers" },
  { name: "Jira Software", status: "Inactive", icon: "fa-jira", color: "#0052cc", desc: "Student task management" },
  { name: "Slack / Teams", status: "Connected", icon: "fa-comment", color: "#4a154b", desc: "Notification broadcasting" },
  { name: "AWS S3 Sync", status: "Connected", icon: "fa-aws", color: "#ff9900", desc: "Binary & asset storage" },
];

export default function IntegrationHubPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="page-title gradient-text">Integration Hub</h1>
          <p className="text-muted-foreground mt-2">Connect ProjectHub with external tools, research databases, and cloud storage.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {INTEGRATIONS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="premium-card group hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform" style={{ color: item.color }}>
                    <i className={`fab ${item.icon.startsWith('fa-') ? item.icon : 'fa-grid'}`}></i>
                    {item.name === "IEEE Xplore API" && <i className="fas fa-book"></i>}
                  </div>
                  <span className={`text-[10px] px-2 py-1 rounded-md font-black uppercase ${item.status === 'Connected' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-muted-foreground'}`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{item.desc}</p>
              </div>
              
              <button className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${item.status === 'Connected' ? 'bg-white/5 hover:bg-white/10 text-secondary-foreground' : 'bg-primary shadow-lg shadow-primary/20'}`}>
                {item.status === 'Connected' ? 'Manage Connection' : 'Setup Integration'}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="premium-card bg-primary/5 border-primary/20">
            <h3 className="font-bold mb-4 flex items-center gap-3">
              <i className="fas fa-code-branch text-primary"></i> GitHub Auto-Sync Rules
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 rounded-xl bg-black/20 text-xs">
                <span>Trigger review on PR Merge</span>
                <div className="w-8 h-4 bg-primary rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div></div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-black/20 text-xs">
                <span>Auto-fetch README for Summary</span>
                <div className="w-8 h-4 bg-primary rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div></div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-white/5 text-xs opacity-50">
                <span>Run CI tests on submission</span>
                <div className="w-8 h-4 bg-white/20 rounded-full relative"><div className="absolute left-1 top-1 w-2 h-2 bg-white rounded-full"></div></div>
              </div>
            </div>
          </div>

          <div className="premium-card">
            <h3 className="font-bold mb-4">External Search Pulse</h3>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                <span className="text-xs font-semibold">Scanning IEEE Xplore for similar abstracts...</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: "65%" }} transition={{ duration: 2, repeat: Infinity }} className="h-full bg-primary"></motion.div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-4">Cross-referencing 240,000+ papers for semantic similarity.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
