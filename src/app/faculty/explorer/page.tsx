import { db } from "@/lib/db";
import Link from "next/link";

export default async function Explorer() {
  const projects = await db.project.findMany({ include: { student: true } });

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Batch Explorer</span>
        </div>
        <h1 className="pg-title">Batch Explorer <i className="fas fa-compass" style={{ color: "var(--p2)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Directory containing {projects.length} system wide projects.</p>
      </div>

      <div className="filter-bar">
        <select className="fsel" defaultValue="BCA 2024-27">
          <option>All Batches</option>
          <option>BE 2022-26</option>
          <option value="BCA 2024-27">BCA 2024–27 (Active)</option>
        </select>
        <select className="fsel"><option>All Departments</option><option>CSE</option><option>ECE</option><option>BCA</option></select>
        <input type="text" className="finput" placeholder="Search by Project Title or Tech Stack" style={{ flex: 1 }} />
      </div>

      <div className="proj-grid">
        {projects.map((p, i) => {
          let tech: string[] = [];
          try {
            tech = JSON.parse(p.techStack || "[]");
          } catch (e) {
            tech = ["Project"];
          }
          return (
          <div key={p.id} className="proj-card">
            <div className="pc-banner" style={{ background: `linear-gradient(135deg, var(--bg2), rgba(124,106,247,0.15))` }}>
               <i className="fas fa-layer-group pc-banner-icon" style={{ color: "var(--p)" }}></i>
            </div>
            <div className="pc-body">
              <div className="pc-title">{p.title}</div>
              <div className="pc-desc">{p.description}</div>
              <div className="tags" style={{ marginTop: ".8rem" }}>
                {tech.slice(0,3).map((t: string) => <span key={t} className="tag">{t}</span>)}
                {tech.length > 3 && <span className="tag">+{tech.length-3}</span>}
              </div>
            </div>
            <div className="pc-footer">
              <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                <div className={`av av${(i%8)+1}`} style={{ width: "22px", height: "22px", fontSize: ".5rem" }}>{p.student.name.charAt(0)}</div>
                <span style={{ fontSize: ".7rem", color: "var(--text2)", fontWeight: 600 }}>{p.student.name}</span>
              </div>
              <Link href={`/faculty/evaluation?id=${p.id}`} className="btn btn-ghost btn-xs" style={{ padding: ".2rem .5rem", fontSize: ".65rem" }}>Open</Link>
            </div>
          </div>
        )})}
      </div>
    </div>
  );
}
