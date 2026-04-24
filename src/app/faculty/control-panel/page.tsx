"use client";

import { motion } from "framer-motion";

export default function SystemControlPanelPage() {
  const tasks = [
    { title: "Review 5 Pending Submissions", deadline: "Today", priority: "High" },
    { title: "Moderation: Dispuite #29", deadline: "Tomorrow", priority: "Medium" },
    { title: "Update Rubric: IoT Phase 2", deadline: "14 Apr", priority: "Low" },
  ];

  const alerts = [
    { icon: "fa-triangle-exclamation", text: "High Plagiarism Match (84%) in Project 'FinSecure'", time: "12m ago", color: "text-red-500" },
    { icon: "fa-robot", text: "AI Analysis Batch #24 Complete", time: "45m ago", color: "text-primary" },
    { icon: "fa-user-clock", text: "3 students requested office hour extensions", time: "2h ago", color: "text-amber-500" },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="page-title gradient-text">System Control Panel</h1>
            <p className="text-muted-foreground mt-2">Centralized command center for real-time monitoring and task orchestration.</p>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Workload Status</div>
              <div className="text-emerald-500 font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Optimal
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Monitor */}
          <div className="lg:col-span-3 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Active Reviews", val: "12", icon: "fa-spinner fa-spin", color: "text-primary" },
                { label: "Alerts (24h)", val: "08", icon: "fa-bell", color: "text-amber-500" },
                { label: "System Health", val: "99%", icon: "fa-heartbeat", color: "text-emerald-500" },
              ].map((item, idx) => (
                <div key={idx} className="premium-card flex flex-col items-center justify-center p-8">
                  <i className={`fas ${item.icon} text-3xl mb-4 ${item.color}`}></i>
                  <div className="text-4xl font-black mb-1">{item.val}</div>
                  <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="premium-card">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-3">
                <i className="fas fa-tasks text-primary"></i> Priority Workload
              </h3>
              <div className="space-y-4">
                {tasks.map((task, idx) => (
                  <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-white/[0.02] border border-white/5 group hover:bg-white/5 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${task.priority === 'High' ? 'bg-red-500 animate-pulse' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-primary'}`}></div>
                      <div>
                        <div className="text-sm font-bold group-hover:text-primary transition-colors">{task.title}</div>
                        <div className="text-[11px] text-muted-foreground">Deadline: {task.deadline}</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all border border-white/5 opacity-0 group-hover:opacity-100">Start Task</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="space-y-6">
            <div className="premium-card border-l-4 border-l-primary/40 h-full">
              <h3 className="font-bold mb-6 flex items-center gap-3">
                <i className="fas fa-bolt text-primary"></i> Real-time Activity
              </h3>
              <div className="space-y-6">
                {alerts.map((alert, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className={`mt-1 text-sm ${alert.color}`}><i className={`fas ${alert.icon}`}></i></div>
                    <div>
                      <p className="text-xs font-semibold leading-relaxed">{alert.text}</p>
                      <span className="text-[9px] text-muted-foreground">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border border-white/5">
                View All Activity
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
