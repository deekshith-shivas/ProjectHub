"use client";

import { useState } from "react";

export default function AnnounceClient({ announcements }: { announcements: any[] }) {
  const [data, setData] = useState(announcements);

  const handlePost = async (e: any) => {
    e.preventDefault();
    const title = e.target.title.value;
    const message = e.target.msg.value;
    
    // In full production, this would `fetch('/api/announcements', { method: 'POST' })`
    // We statically unshift for immediate UX resolution:
    if (title && message) {
      setData([{ id: Math.random(), title, message, authorName: "Prof. Suresh M.", createdAt: new Date() }, ...data]);
      e.target.reset();
    }
  };

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Announcements</span>
        </div>
        <h1 className="pg-title">Broadcast Center <i className="fas fa-bullhorn" style={{ color: "var(--b)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Send critical push notifications mapped to student dashboards natively.</p>
      </div>

      <div className="g12">
        <div className="pcard">
          <div className="pcard-head"><div className="pcard-title">Compose Message</div></div>
          <div className="pcard-body">
             <form onSubmit={handlePost} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={{ fontSize: ".75rem", color: "var(--text3)", fontWeight: 700, display: "block", marginBottom: ".5rem" }}>Subject Title</label>
                  <input name="title" className="finput" style={{ width: "100%" }} placeholder="E.g. Phase 2 Deadlines updated..." required />
                </div>
                <div>
                  <label style={{ fontSize: ".75rem", color: "var(--text3)", fontWeight: 700, display: "block", marginBottom: ".5rem" }}>Content Body</label>
                  <textarea name="msg" className="finput" style={{ width: "100%", height: "150px", resize: "none" }} placeholder="Type detailed global memo..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}><i className="fas fa-paper-plane"></i> Publish Globally</button>
             </form>
          </div>
        </div>

        <div className="pcard">
          <div className="pcard-head"><div className="pcard-title">Recent Broadcasts</div></div>
          <div style={{ padding: "0 1.4rem" }}>
             {data.map((a: any, i: number) => (
                <div key={a.id} className="feed-item" style={{ flexDirection: "column", gap: ".5rem", padding: "1.2rem 0" }}>
                   <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                      <div className="av av4"><i className="fas fa-bullhorn"></i></div>
                      <div style={{ flex: 1 }}>
                         <div className="feed-text"><strong style={{ color: "#fff" }}>{a.title}</strong></div>
                         <div className="feed-time" style={{ color: "var(--text3)" }}>{a.authorName} • {new Date(a.createdAt).toLocaleString()}</div>
                      </div>
                   </div>
                   <div style={{ marginTop: ".5rem", padding: "1rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", fontSize: ".85rem", color: "var(--text)" }}>
                      {a.message}
                   </div>
                </div>
             ))}
             {data.length === 0 && <div style={{ padding: "2rem", textAlign: "center", color: "var(--text3)" }}>No announcements exist.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
