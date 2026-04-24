import { db } from "@/lib/db";
import Link from "next/link";

export default async function AssignedProjectsPage() {
  const projects = await db.project.findMany({
    include: { student: true }
  });

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Assigned Projects</span>
        </div>
        <h1 className="pg-title">Assigned Projects</h1>
        <p className="pg-sub">Database driven list of all projects assigned to you for evaluation.</p>
      </div>

      <div className="filter-bar">
        <select className="fsel"><option>All Batches</option><option>BE 2022-26</option></select>
        <select className="fsel"><option>Status: All</option><option>Pending</option><option>Approved</option></select>
        <input type="text" className="finput" placeholder="Search by USN or Name" />
      </div>

      <div className="pcard table-wrap" style={{ padding: "0" }}>
        <table style={{ margin: "0" }}>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>USN</th>
              <th>Project</th>
              <th>Resources</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p: any, i: number) => (
              <tr key={p.id}>
                <td className="td-user">
                  <div className={`av av${(i%8)+1}`}>{p.student.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{p.student.name}</div>
                    <div style={{ fontSize: ".7rem", color: "var(--text3)" }}>{p.student.department}</div>
                  </div>
                </td>
                <td style={{ fontFamily: "JetBrains Mono", fontSize: ".75rem" }}>{p.student.usn}</td>
                <td style={{ fontWeight: 500 }}>{p.title}</td>
                <td>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" className="badge b-green" style={{ textDecoration: "none", fontSize: ".65rem" }}><i className="fas fa-link"></i> Demo</a>}
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" className="badge b-blue" style={{ textDecoration: "none", fontSize: ".65rem" }}><i className="fab fa-github"></i> Repo</a>}
                    {!p.liveUrl && !p.githubUrl && <span style={{ color: "var(--text3)", fontSize: ".7rem" }}>No links</span>}
                  </div>
                </td>
                <td>
                  {["Approved", "approved"].includes(p.status) ? (
                    <span className="badge b-green"><i className="fas fa-check"></i> Approved</span>
                  ) : ["Pending", "pending", "Assigned", "assigned", "Assigned to Faculty"].includes(p.status) ? (
                    <span className="badge b-amber"><i className="fas fa-hourglass-half"></i> Pending</span>
                  ) : (
                    <span className="badge b-blue"><i className="fas fa-sync"></i> Changes</span>
                  )}
                </td>
                <td><Link href={`/faculty/evaluation?id=${p.id}`} className="btn btn-purple btn-xs" style={{ fontSize: ".7rem", padding: ".3rem .7rem" }}>Evaluate</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
