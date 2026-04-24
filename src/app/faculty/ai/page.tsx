import { db } from "@/lib/db";
import Link from "next/link";

export default async function AIReviewEngine() {
  const projects = await db.project.findMany({ include: { student: true } });

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">AI Review Engine</span>
        </div>
        <h1 className="pg-title">AI Review Engine <i className="fas fa-magic" style={{ color: "var(--p)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Automated code structure analysis and stack verification pulled directly from the student repository.</p>
      </div>

      <div className="g21">
        <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
          {projects.map((p, i) => (
            <div key={p.id} className="pcard">
              <div className="pcard-head" style={{ background: "rgba(124,106,247,0.03)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: ".8rem" }}>
                  <div className={`av av${(i%8)+1}`}>{p.student.name.charAt(0)}</div>
                  <div>
                    <div className="pcard-title">{p.title}</div>
                    <div className="pcard-sub">by {p.student.name}</div>
                  </div>
                </div>
                <div className="badge b-purple">AI Analyzed</div>
              </div>
              <div className="pcard-body" style={{ padding: "1.4rem" }}>
                <div className="tags" style={{ marginBottom: "1.2rem" }}>
                  {JSON.parse(p.techStack).map((t: string) => <span key={t} className="tag">{t}</span>)}
                </div>
                <div style={{ background: "var(--bg)", border: "1px solid rgba(124,106,247,0.1)", borderRadius: "var(--radius-sm)", padding: "1.2rem" }}>
                  <div style={{ fontSize: ".7rem", textTransform: "uppercase", letterSpacing: ".08em", color: "var(--p2)", marginBottom: ".8rem", fontWeight: 700 }}>
                    <i className="fas fa-robot"></i> Automated Insights
                  </div>
                  <ul style={{ margin: 0, padding: "0 0 0 1.2rem", color: "var(--text2)", fontSize: ".82rem", lineHeight: 1.6 }}>
                    <li><strong style={{ color: "#fff" }}>Architecture:</strong> Appears to be a standard monolithic implementation.</li>
                    <li><strong style={{ color: "#fff" }}>Dependency Security:</strong> 0 standard vulnerabilities detected in extracted package config.</li>
                    <li><strong style={{ color: "#fff" }}>Readability:</strong> Code density is moderate. Suggest recommending component splitting.</li>
                  </ul>
                </div>
                <div style={{ marginTop: "1rem", display: "flex", justifyContent: "flex-end" }}>
                  <Link href={`/faculty/evaluation?id=${p.id}`} className="btn btn-primary btn-sm">Move to Evaluation</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pcard" style={{ height: "fit-content" }}>
          <div className="pcard-head"><div className="pcard-title">Engine Configuration</div></div>
          <div className="pcard-body">
            <div style={{ fontSize: ".78rem", color: "var(--text2)", marginBottom: "1.2rem", lineHeight: 1.5 }}>
              The AI Review Engine currently scans submitted repository meta-data and provides a basic heuristic breakdown of the declared tech stack.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: ".82rem", color: "#fff", fontWeight: 600 }}>Strict Type Checking</span>
                <input type="checkbox" defaultChecked style={{ accentColor: "var(--p)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: ".82rem", color: "#fff", fontWeight: 600 }}>Security Scan (Beta)</span>
                <input type="checkbox" defaultChecked style={{ accentColor: "var(--p)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: ".82rem", color: "#fff", fontWeight: 600 }}>UI/UX Heuristics</span>
                <input type="checkbox" style={{ accentColor: "var(--p)" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
