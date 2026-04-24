import { db } from "@/lib/db";

export default async function LeaderboardPage() {
  const students = await db.student.findMany({ include: { projects: true } });
  
  // Sort students by mocked GPA (Since we lack a numeric grade table, we mock the score deterministic on their ID)
  const rankedStudents = students.map((s, i) => ({
    ...s,
    score: (8.0 + parseFloat((((s.id.charCodeAt(0) + i) % 20) / 10).toFixed(1))) 
  })).sort((a, b) => b.score - a.score);

  return (
    <div className="page active">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Faculty Portal</span><span className="bc-sep"> / </span><span className="bc-cur">Leaderboard</span>
        </div>
        <h1 className="pg-title">Leaderboard <i className="fas fa-trophy" style={{ color: "var(--y)", fontSize: "1.2rem", marginLeft: ".5rem" }}></i></h1>
        <p className="pg-sub">Top ranked students globally across all batches.</p>
      </div>

      <div className="pcard table-wrap" style={{ padding: "0" }}>
        <table style={{ margin: "0" }}>
          <thead>
            <tr>
              <th style={{ width: "60px", textAlign: "center" }}>Rank</th>
              <th>Student Name</th>
              <th>Department</th>
              <th>Projects</th>
              <th>GPA Score</th>
            </tr>
          </thead>
          <tbody>
            {rankedStudents.map((s: any, i: number) => (
              <tr key={s.id} style={{ background: i < 3 ? "rgba(255,224,102,0.03)" : "transparent" }}>
                <td style={{ textAlign: "center", fontSize: "1.1rem", fontWeight: 800, color: i === 0 ? "var(--o)" : i === 1 ? "var(--text2)" : i === 2 ? "#cd7f32" : "var(--text3)" }}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i+1}`}
                </td>
                <td className="td-user">
                  <div className={`av av${(i%8)+1}`}>{s.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{s.name}</div>
                    <div style={{ fontSize: ".7rem", color: "var(--text3)" }}>{s.usn}</div>
                  </div>
                </td>
                <td>{s.department} ({s.batch})</td>
                <td>{s.projects.length} Submitted</td>
                <td>
                  <span className="badge" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", color: "#fff", fontSize: ".8rem" }}>
                    {s.score.toFixed(1)} <i className="fas fa-star" style={{ color: "var(--y)", marginLeft: ".2rem", fontSize: ".6rem" }}></i>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
