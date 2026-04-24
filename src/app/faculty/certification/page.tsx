"use client";

import { motion } from "framer-motion";

const RECENT_ISSUES = [
  { id: 1, name: "Arjun Sharma", type: "Excellence Certificate", date: "10 Apr, 2024", status: "Sent" },
  { id: 2, name: "Priya Kapoor", type: "Internship Recommendation", date: "08 Apr, 2024", status: "Signed" },
  { id: 3, name: "Vikas Rao", type: "Technical Endorsement", date: "05 Apr, 2024", status: "Draft" },
];

export default function CertificationSystemPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h1 className="page-title gradient-text">Certification & Endorsements</h1>
            <p className="text-muted-foreground mt-2">Validate student achievements and issue official institutional credentials.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm font-bold transition-all">
              <i className="fas fa-file-signature mr-2"></i> Manage Templates
            </button>
            <button className="px-6 py-2.5 bg-primary rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
              <i className="fas fa-plus mr-2"></i> New Credential
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Issuance */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <i className="fas fa-history text-muted-foreground"></i> Recently Issued
            </h3>
            <div className="premium-card p-0 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/[0.02]">
                  <tr>
                    <th className="p-4 text-[10px] uppercase font-bold text-muted-foreground">Recipient</th>
                    <th className="p-4 text-[10px] uppercase font-bold text-muted-foreground">Credential Type</th>
                    <th className="p-4 text-[10px] uppercase font-bold text-muted-foreground">Date</th>
                    <th className="p-4 text-[10px] uppercase font-bold text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {RECENT_ISSUES.map((issue) => (
                    <tr key={issue.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                            {issue.name.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <span className="text-sm font-semibold">{issue.name}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-xs">{issue.type}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-[10px] text-muted-foreground">{issue.date}</div>
                      </td>
                      <td className="p-4 text-right">
                        <button className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground transition-colors"><i className="fas fa-download"></i></button>
                        <button className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground transition-colors"><i className="fas fa-share-alt"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions / Endorsements */}
          <div className="space-y-6">
            <div className="premium-card bg-amber-500/10 border-amber-500/20">
              <h3 className="font-bold mb-4 flex items-center gap-3 text-amber-500">
                <i className="fas fa-award"></i> Merit Badges
              </h3>
              <p className="text-xs text-secondary-foreground mb-6">Assign digital badges for specific technical skills demonstrated in projects.</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "fa-rocket", label: "Speed Demon" },
                  { icon: "fa-bug-slash", label: "Bug Hunter" },
                  { icon: "fa-code", label: "Clean Coder" },
                  { icon: "fa-layer-group", label: "Full Stack" },
                ].map((badge, idx) => (
                  <button key={idx} className="p-3 rounded-xl bg-black/20 hover:bg-black/40 border border-white/5 flex flex-col items-center gap-2 transition-all">
                    <i className={`fas ${badge.icon} text-amber-500`}></i>
                    <span className="text-[10px] font-bold">{badge.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="premium-card">
              <h3 className="font-bold mb-4">Letter of Recommendation</h3>
              <p className="text-[10px] text-muted-foreground mb-4 leading-relaxed">
                Generate AI-assisted LORs based on student performance, technical score, and feedback history.
              </p>
              <button className="w-full py-2.5 bg-primary/20 hover:bg-primary/40 rounded-xl text-xs font-bold text-primary transition-all border border-primary/20">
                Generate with AI reviewer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
