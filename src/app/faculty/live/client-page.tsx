"use client";

import { useEffect, useState } from "react";

export default function LiveMonitorClient() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    // Simulated connection to Next.js API / DB polling
    const data = [
      { id: 1, type: "SUBMIT", user: "Arjun S.", time: "Just now", msg: "Pushed new commit to AI Project." },
      { id: 2, type: "GRADE", user: "Auto-Grader", time: "2 min ago", msg: "Test suites passed globally." },
      { id: 3, type: "ALERT", user: "System", time: "15 min ago", msg: "High traffic detected on Submissions DB." }
    ];
    setLogs(data);

    const int = setInterval(() => {
      setLogs(prev => [
        { id: Math.random(), type: "PING", user: "Heartbeat", time: "Just now", msg: "Connection nominal." },
        ...prev.slice(0, 9)
      ]);
    }, 8000);

    return () => clearInterval(int);
  }, []);

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Live Monitor</span>
        </div>
        <h1 className="pg-title">Live Monitor <div className="live-dot" style={{ display:"inline-block", marginLeft:"1rem" }}></div></h1>
        <p className="pg-sub">Real-time socket connection for backend events.</p>
      </div>

      <div className="pcard">
        <div className="pcard-head" style={{ borderBottom: "1px solid var(--border)" }}>
           <div className="pcard-title" style={{ display: "flex", gap: ".5rem", alignItems: "center" }}><i className="fas fa-satellite-dish" style={{ color: "var(--g)" }}></i> Server Stream Terminal</div>
        </div>
        <div className="pcard-body" style={{ background: "#0a0a14", fontFamily: "JetBrains Mono, monospace" }}>
          {logs.map((L, i) => (
             <div key={L.id} style={{ padding: ".8rem 0", borderBottom: "1px solid rgba(255,255,255,0.02)", display: "flex", gap: "1rem", fontSize: ".8rem" }}>
               <span style={{ color: "var(--text3)", width: "80px" }}>{L.time}</span>
               <span style={{ color: L.type === "SUBMIT" ? "var(--g)" : L.type === "ALERT" ? "var(--r)" : "var(--p2)", fontWeight: 700, width: "80px" }}>[{L.type}]</span>
               <span style={{ color: "#fff", width: "100px" }}>{L.user}</span>
               <span style={{ color: "var(--text2)", flex: 1 }}>{L.msg}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
