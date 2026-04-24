import { db } from "@/lib/db";
import Link from "next/link";

export default async function PerformanceHub() {
  const students = await db.student.findMany({ include: { projects: true } });

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Performance Hub</span>
        </div>
        <h1 className="pg-title">Performance Hub <i className="fas fa-chart-line" style={{ color: "var(--b)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Live metrics and analytics for all registered members.</p>
      </div>

      <div className="pcard table-wrap">
        <table style={{ margin: "0" }}>
          <thead>
            <tr>
              <th>Student</th>
              <th>Department</th>
              <th>Projects</th>
              <th>Avg Score (Mock)</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s: any, i: number) => {
              const score = (8 + (i % 2)).toFixed(1);
              return (
              <tr key={s.id}>
                <td className="td-user">
                  <div className={`av av${(i%8)+1}`}>{s.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{s.name}</div>
                    <div style={{ fontSize: ".7rem", color: "var(--text3)" }}>{s.usn}</div>
                  </div>
                </td>
                <td>{s.department} - {s.batch}</td>
                <td>{s.projects.length} submissions</td>
                <td><span className="badge b-purple">{score} GPA</span></td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>
    </div>
  );
}
