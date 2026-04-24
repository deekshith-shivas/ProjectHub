import { db } from "@/lib/db";
import Link from "next/link";

export default async function PlagiarismChecker() {
  const projects = await db.project.findMany({ include: { student: true } });

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Plagiarism Checker</span>
        </div>
        <h1 className="pg-title">Plagiarism Checker <i className="fas fa-shield-alt" style={{ color: "var(--o)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Review submission authenticity against global repositories and internal databases.</p>
      </div>

      <div className="pcard table-wrap">
        <table style={{ margin: "0" }}>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Project Title</th>
              <th>Similarity Score</th>
              <th>Status Flag</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p: any, i: number) => {
              // Mock similarity score purely for visual purposes
              const score = (i % 3 === 0) ? 12 : (i % 5 === 0) ? 45 : 2;
              const isHigh = score > 30;
              
              return (
              <tr key={p.id}>
                <td className="td-user">
                  <div className={`av av${(i%8)+1}`}>{p.student.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{p.student.name}</div>
                    <div style={{ fontSize: ".7rem", color: "var(--text3)" }}>{p.student.usn}</div>
                  </div>
                </td>
                <td style={{ fontWeight: 500 }}>{p.title}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                    <span style={{ fontWeight: 700, color: isHigh ? "var(--r)" : "var(--g)" }}>{score}%</span>
                    <div style={{ width: "60px", height: "4px", background: "var(--surface)", borderRadius: "2px" }}>
                      <div style={{ width: `${score}%`, height: "100%", background: isHigh ? "var(--r)" : "var(--g)", borderRadius: "2px" }}></div>
                    </div>
                  </div>
                </td>
                <td>
                  {isHigh ? (
                    <span className="badge b-red"><i className="fas fa-exclamation-triangle"></i> Review Required</span>
                  ) : (
                    <span className="badge b-green"><i className="fas fa-check-circle"></i> Clean</span>
                  )}
                </td>
                <td><Link href={`/faculty/evaluation?id=${p.id}`} className="btn btn-ghost btn-xs" style={{ fontSize: ".7rem", padding: ".3rem .7rem" }}>Investigate</Link></td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>
    </div>
  );
}
