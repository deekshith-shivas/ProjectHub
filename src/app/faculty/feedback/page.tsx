import { db } from "@/lib/db";
import Link from "next/link";

export default async function Feedback() {
  // Query only submissions where faculty feedback isn't empty!
  const submissions = await db.submission.findMany({
    where: { facultyFeedback: { not: "" } },
    include: { project: { include: { student: true } } },
    orderBy: { reviewedAt: 'desc' }
  });

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Feedback Center</span>
        </div>
        <h1 className="pg-title">Feedback Log <i className="fas fa-comment-dots" style={{ color: "var(--o)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Historical timeline of all comments securely routed to databases.</p>
      </div>

      <div className="pcard">
        {submissions.length === 0 ? (
          <div className="pcard-body" style={{ textAlign: "center", padding: "3rem", color: "var(--text3)" }}>
             <i className="fas fa-comment-slash" style={{ fontSize: "2rem", marginBottom: "1rem" }}></i>
             <div>No feedback has been issued yet.</div>
          </div>
        ) : (
          <div style={{ padding: "0 1.4rem" }}>
            {submissions.map((s: any, i: number) => (
              <div key={s.id} className="feed-item" style={{ flexDirection: "column", gap: ".5rem", padding: "1.2rem 0" }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                  <div className={`av av${(i%8)+1}`}>{s.project.student.name.charAt(0)}</div>
                  <div style={{ flex: 1 }}>
                    <div className="feed-text"><strong style={{ color: "#fff" }}>To: {s.project.student.name}</strong> • {s.project.title}</div>
                    <div className="feed-time" style={{ color: "var(--p2)" }}>{new Date(s.reviewedAt).toLocaleString()}</div>
                  </div>
                  {s.status === "Approved" ? <span className="badge b-green">Approved</span> : <span className="badge b-blue">Changes</span>}
                </div>
                <div style={{ marginTop: ".5rem", padding: "1rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", fontSize: ".85rem", color: "var(--text)", fontStyle: "italic", lineHeight: 1.5 }}>
                  "{s.facultyFeedback}"
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
