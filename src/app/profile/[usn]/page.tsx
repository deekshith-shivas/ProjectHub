import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";
import { Code2, GraduationCap, Medal, Star, Briefcase, Mail } from "lucide-react";

interface Props {
  params: Promise<{ usn: string }>;
}

// Generate Static Params for seeded students to make it fast
export async function generateStaticParams() {
  const prisma = new PrismaClient();
  const students = await prisma.student.findMany({ select: { usn: true } });
  return students.map((s) => ({ usn: s.usn }));
}

export default async function ProfilePage({ params }: Props) {
  const { usn } = await params;
  const prisma = new PrismaClient();
  const student = await prisma.student.findUnique({
    where: { usn: usn.toUpperCase() },
    include: {
      projects: {
        where: { status: "approved" },
        orderBy: { createdAt: "desc" }
      },
      studentBadges: {
        include: { badge: true }
      }
    }
  });

  if (!student) return notFound();

  const skills = JSON.parse(student.skills || "[]");

  return (
    <div className="min-h-screen bg-[#080810] text-[#f0f0ff] font-['Instrument_Sans'] relative overflow-hidden selection:bg-purple-500/30">
      <div className="fixed inset-0 bg-[url('data:image/svg+xml,%3Csvg_viewBox=%220_0_256_256%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%220.9%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23n)%22_opacity=%220.03%22/%3E%3C/svg%3E')] opacity-40 pointer-events-none z-50"></div>
      
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 font-['Cabinet_Grotesk'] font-black text-xl tracking-tight bg-gradient-to-br from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-white text-sm">P</span>
            ProjectHub
          </div>
          <a href="/login" className="text-sm font-medium text-white/50 hover:text-white transition">Login to Portal</a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-16 relative z-10">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-10 items-start mb-20 relative">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-[2rem] bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-5xl md:text-7xl font-['Cabinet_Grotesk'] font-black shadow-[0_0_50px_rgba(168,85,247,0.3)] shrink-0 self-center md:self-start">
            {student.avatar || student.name.charAt(0)}
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-['Cabinet_Grotesk'] font-black tracking-tight mb-2 text-white">
              {student.name}
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-6 font-medium">
              Top <span className="text-purple-400">10%</span> BCA Student at {student.institution}
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-white/50 font-mono mb-8">
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"><Code2 className="w-4 h-4"/>USN: {student.usn}</span>
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"><GraduationCap className="w-4 h-4"/>{student.department} · {student.year}</span>
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"><Mail className="w-4 h-4"/>{student.email}</span>
            </div>

            <div className="text-white/80 leading-relaxed max-w-3xl text-sm md:text-base border-l-2 border-purple-500 pl-4 bg-purple-500/5 py-2">
              "{student.bio || `Passionate student developing high-impact academic projects.`}"
            </div>
          </div>
          
          {/* Gamification Stats */}
          <div className="w-full md:w-auto bg-black/20 border border-white/10 rounded-2xl p-6 flex flex-row md:flex-col gap-6 justify-center items-center shadow-xl backdrop-blur-md">
            <div className="text-center px-4 md:px-0">
              <p className="text-xs text-amber-400 uppercase tracking-widest font-bold mb-1">Rank Level</p>
              <p className="text-3xl font-black font-['Cabinet_Grotesk'] text-white">{student.level}</p>
            </div>
            <div className="w-px h-10 md:w-full md:h-px bg-white/10"></div>
            <div className="text-center px-4 md:px-0">
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">Total Points</p>
              <p className="text-2xl font-bold font-mono text-amber-400">{student.points}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
          
          {/* Projects Area */}
          <div className="space-y-8">
            <h2 className="text-2xl font-['Cabinet_Grotesk'] font-bold flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-cyan-400" /> Featured Projects
            </h2>
            
            {student.projects.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl text-white/30">
                No approved projects available yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {student.projects.map(p => (
                  <div key={p.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-500/30 transition-all duration-300 group">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">{p.title}</h3>
                    <p className="text-sm text-white/50 mb-4 line-clamp-3">{p.aiSummary || p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {JSON.parse(p.techStack).slice(0,3).map((t: string, i: number) => (
                         <span key={i} className="text-[10px] font-mono bg-white/5 text-white/50 px-2 py-0.5 rounded border border-white/10">{t}</span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      {p.liveUrl && <a href={p.liveUrl} className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 hover:bg-cyan-400/20 px-4 py-2 rounded-lg transition">Live Demo</a>}
                      {p.githubUrl && <a href={p.githubUrl} className="text-xs font-semibold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition">Source Code</a>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar Area */}
          <div className="space-y-12">
            
            {/* Skills */}
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                <Code2 className="w-5 h-5 text-purple-400" /> Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s: string, i: number) => (
                  <span key={i} className="text-xs font-medium text-purple-300 bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-lg shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                    {s}
                  </span>
                ))}
                {skills.length === 0 && <p className="text-sm text-white/30">No skills added yet.</p>}
              </div>
            </div>

            {/* Badges */}
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                <Medal className="w-5 h-5 text-amber-500" /> Achievements
              </h2>
              {student.studentBadges.length === 0 ? (
                 <p className="text-sm text-white/30">No badges earned yet.</p>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {student.studentBadges.map(sb => (
                    <div key={sb.id} className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex flex-col items-center text-center justify-center aspect-square shadow-[0_0_15px_rgba(245,158,11,0.15)] group relative">
                      <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">{sb.badge.icon}</div>
                      <div className="text-[9px] font-bold text-amber-200 leading-tight">{sb.badge.name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </main>
      
      <footer className="border-t border-white/5 mt-20 bg-black/40 py-8 text-center text-sm text-white/30 font-mono">
        ProjectHub © {new Date().getFullYear()} · Vimtech Student Portfolio
      </footer>
    </div>
  );
}
