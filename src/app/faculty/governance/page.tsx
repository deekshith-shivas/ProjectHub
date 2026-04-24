"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function GovernancePage() {
  const [activeTab, setActiveTab] = useState("rubrics");

  const rubrics = [
    { id: 1, name: "Final Year Core", weight: "40%", criteria: 8, status: "Active" },
    { id: 2, name: "IoT Specialization", weight: "25%", criteria: 5, status: "Active" },
    { id: 3, name: "UX/UI Design Lab", weight: "15%", criteria: 4, status: "Draft" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="page-title gradient-text">Academic Governance</h1>
          <p className="text-muted-foreground mt-2">Standardize evaluation metrics and manage institutional grading policies.</p>
        </div>

        <div className="flex gap-2 mb-8 p-1 bg-white/5 rounded-2xl w-fit">
          {["rubrics", "moderation", "policies"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${activeTab === tab ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-white/5 text-muted-foreground"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Controls */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === "rubrics" && (
              <div className="space-y-4">
                {rubrics.map((rubric) => (
                  <motion.div key={rubric.id} variants={itemVariants} className="premium-card flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <i className="fas fa-table-list"></i>
                      </div>
                      <div>
                        <h4 className="font-bold">{rubric.name}</h4>
                        <p className="text-xs text-muted-foreground">{rubric.criteria} Evaluation Criteria • Total Weight: {rubric.weight}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded-md ${rubric.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/10 text-muted-foreground'}`}>
                        {rubric.status}
                      </span>
                      <button className="p-2 hover:bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                        <i className="fas fa-edit text-muted-foreground"></i>
                      </button>
                    </div>
                  </motion.div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-white/5 rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all group">
                  <i className="fas fa-plus mr-2 text-muted-foreground group-hover:text-primary"></i>
                  <span className="text-sm font-semibold text-muted-foreground group-hover:text-primary">Define New Rubric</span>
                </button>
              </div>
            )}

            {activeTab === "moderation" && (
              <div className="premium-card">
                <h3 className="font-bold mb-6">Pending Re-evaluations</h3>
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 mb-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500">
                        <i className="fas fa-exclamation-circle"></i>
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Mark Dispute #0293</div>
                        <div className="text-[10px] text-muted-foreground italic">Student: Rahul V. • Current Grade: B+</div>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 rounded-lg text-[10px] font-bold transition-all uppercase">Moderate</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Info Sidebar */}
          <div className="space-y-6">
            <motion.div variants={itemVariants} className="premium-card bg-indigo-600/10 border-indigo-600/20">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <i className="fas fa-shield-halved text-indigo-400"></i> Quality Standards
              </h4>
              <p className="text-xs text-secondary-foreground leading-relaxed mb-4">
                Institutional policies require at least 2 evaluators for projects with AI scores &gt; 90%.
              </p>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[75%] h-full bg-indigo-500"></div>
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
                <span>Policy Compliance</span>
                <span>75%</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="premium-card">
              <h4 className="font-bold mb-4">Distribution Rules</h4>
              <div className="space-y-3">
                {[
                  { label: "Grade A Range", val: "90-100" },
                  { label: "Bell Curve Limit", val: "15%" },
                  { label: "Min. Pass Marks", val: "40" },
                ].map((rule, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{rule.label}</span>
                    <span className="font-mono text-primary">{rule.val}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
