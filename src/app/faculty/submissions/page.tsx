"use client";

import { motion } from "framer-motion";
import { Users, Search, Filter, Download, ExternalLink, ChevronRight, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function StudentSubmissions() {
  const [activeTab, setActiveTab] = useState("all");

  const submissions = [
    { id: "SUB-001", student: "Arjun Sharma", project: "AI Disease Predictor", batch: "2024-BCA", date: "Oct 12, 2023", status: "Evaluation Pending", type: "Research Paper" },
    { id: "SUB-002", student: "Priya Patel", project: "Smart City Traffic IOT", batch: "2024-BCA", date: "Oct 11, 2023", status: "Approved", type: "Full Stack App" },
    { id: "SUB-003", student: "Kavya Iyer", project: "Blockchain Voting", batch: "2024-BCA", date: "Oct 10, 2023", status: "Revision Required", type: "Web3 Module" },
    { id: "SUB-004", student: "Rohan Das", project: "NLP Chatbot Pro", batch: "2024-BCA", date: "Oct 09, 2023", status: "Evaluation Pending", type: "Python/AI" },
  ];

  return (
    <div className="p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Student Submissions</h1>
            <p className="text-slate-500 font-medium">Monitor and manage all project uploads across your assigned batches.</p>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
                <Download className="w-4 h-4" /> Export All
             </button>
             <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2">
                <Filter className="w-4 h-4" /> Advanced Filter
             </button>
          </div>
        </div>

        {/* Filters/Search */}
        <div className="bg-white border border-slate-100 rounded-[32px] p-2 mb-8 shadow-sm flex flex-col sm:flex-row items-center gap-2">
           <div className="flex-1 relative w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search by student name, project title or USN..." className="w-full pl-12 pr-6 py-3.5 bg-transparent outline-none text-sm font-medium" />
           </div>
           <div className="flex bg-slate-100 p-1 rounded-2xl w-full sm:w-auto">
              {["all", "pending", "evaluated"].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${activeTab === tab ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                >
                  {tab}
                </button>
              ))}
           </div>
        </div>

        {/* Submissions Table/List */}
        <div className="space-y-4">
           {submissions.map((sub, i) => (
             <motion.div
               key={sub.id}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.05 }}
               className="group p-6 bg-white border border-slate-100 rounded-[32px] hover:border-blue-200 hover:shadow-xl transition-all"
             >
                <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                   <div className="flex items-center gap-4 lg:w-1/4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">
                         {sub.student.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                         <div className="text-sm font-bold text-slate-900 mb-0.5">{sub.student}</div>
                         <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{sub.batch}</div>
                      </div>
                   </div>

                   <div className="flex-1">
                      <div className="text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
                        {sub.project}
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] text-slate-500 font-bold">{sub.type}</span>
                      </div>
                      <div className="text-xs text-slate-500 font-medium">Submitted on {sub.date}</div>
                   </div>

                   <div className="lg:w-1/5 flex items-center justify-start lg:justify-center">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 ${
                        sub.status === "Approved" ? "bg-emerald-50 text-emerald-600" :
                        sub.status === "Revision Required" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                      }`}>
                        {sub.status === "Approved" ? <CheckCircle2 className="w-3 h-3" /> :
                         sub.status === "Revision Required" ? <AlertCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {sub.status}
                      </span>
                   </div>

                   <div className="flex items-center gap-3 lg:w-1/6 justify-end">
                      <button className="w-10 h-10 rounded-2xl bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center">
                         <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="flex-1 lg:flex-none px-6 py-2.5 bg-slate-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-blue-600 transition-all">
                         Evaluate <ChevronRight className="w-3 h-3 ml-2 inline" />
                      </button>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}
