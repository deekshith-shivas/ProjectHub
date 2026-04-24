"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Hash,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  X,
  Loader2,
  Sparkles,
  ArrowLeft,
  ShieldCheck
} from "lucide-react";

/* ─── Premium 3D Elements (consistent with Login) ─── */
function Sphere3D({ className, size = "300px", color = "rgba(255,255,255,0.2)" }: { className?: string, size?: string, color?: string }) {
  return (
    <div 
      className={`absolute rounded-full ${className}`}
      style={{ 
        width: size, 
        height: size, 
        background: `radial-gradient(circle at 30% 30%, ${color}, transparent)`,
        boxShadow: "inset -20px -20px 50px rgba(0,0,0,0.1), 0 20px 40px rgba(0,0,0,0.2)",
        backdropFilter: "blur(4px)"
      }}
    />
  );
}

function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ y: [-30, 30, -30], x: [-15, 15, -15] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[20%]"
      >
        <Sphere3D size="350px" color="rgba(255,255,255,0.12)" />
      </motion.div>
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -45, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[15%] right-[10%]"
      >
        <Sphere3D size="220px" color="rgba(255,255,255,0.08)" />
      </motion.div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    usn: "",
    email: "",
    college: "",
    department: "BCA",
    year: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Credentials mismatch. Passwords do not correlate.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration rejected. Check input logic.");
        setIsLoading(false);
        return;
      }

      localStorage.setItem("ph_role", data.user.role);
      localStorage.setItem("ph_name", data.user.name);
      localStorage.setItem("ph_userId", data.user.id);

      setIsSuccess(true);
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch {
      setError("Network bypass failed. System offline.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* ═══════════ LEFT PANEL ═══════════ */}
      <div className="hidden lg:flex lg:w-[40%] relative bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] p-16 flex-col justify-between overflow-hidden">
        <FloatingShapes />
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-[#4f46e5]" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">ProjectHub</span>
        </div>

        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-bold text-white leading-tight mb-8"
          >
            Create Your <br />
            Student <span className="text-indigo-200">Identity</span>
          </motion.h1>
          <p className="text-white/80 text-base font-medium max-w-sm leading-relaxed">
            Join thousands of students managing their academic portfolio with ProjectHub Intelligence.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4 py-8 border-t border-white/20">
           <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-[10px] font-black text-white">S{i}</div>
              ))}
           </div>
           <span className="text-white/90 text-sm font-bold">Joined by 12k+ researchers</span>
        </div>
      </div>

      {/* ═══════════ RIGHT PANEL ═══════════ */}
      <div className="flex-1 flex flex-col px-8 sm:px-12 lg:px-20 xl:px-24 bg-white overflow-y-auto">
        <div className="w-full max-w-2xl mx-auto py-12">
          {/* Header */}
          <div className="mb-8">
             <div className="flex items-center gap-4 mb-6">
                <a href="/" className="inline-flex items-center gap-2 text-slate-400 font-semibold hover:text-[#4f46e5] transition-colors group">
                   <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Home
                </a>
                <div className="w-1 h-1 bg-slate-200 rounded-full" />
                <a href="/login" className="inline-flex items-center gap-2 text-slate-400 font-semibold hover:text-[#4f46e5] transition-colors group">
                   Login Portal
                </a>
             </div>
             <h2 className="text-3xl font-bold text-slate-900 mb-1.5">Initialize Account</h2>
             <p className="text-slate-500 font-medium text-sm">Input your academic parameters to begin.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 font-bold text-sm">
                <X className="w-4 h-4" /> {error}
              </motion.div>
            )}

            {/* Section 1: Identity */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                 <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] whitespace-nowrap">Academic Identity</h3>
                 <div className="h-px w-full bg-slate-100" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Researcher Name</label>
                    <div className="relative group">
                       <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                       <input value={formData.fullName} onChange={e => updateField("fullName", e.target.value)} placeholder="e.g. Alan Turing" required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold placeholder:text-slate-300 transition-all text-sm" />
                    </div>
                 </div>
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">University USN / ID</label>
                    <div className="relative group">
                       <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                       <input value={formData.usn} onChange={e => updateField("usn", e.target.value)} placeholder="1VJ21BCA001" required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold placeholder:text-slate-300 transition-all uppercase text-sm" />
                    </div>
                 </div>
              </div>

              <div className="space-y-1.5">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Institutional Email</label>
                 <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                    <input type="email" value={formData.email} onChange={e => updateField("email", e.target.value)} placeholder="researcher@university.edu" required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold placeholder:text-slate-300 transition-all text-sm" />
                 </div>
              </div>
            </div>

            {/* Section 2: Localization */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                 <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] whitespace-nowrap">Unit Deployment</h3>
                 <div className="h-px w-full bg-slate-100" />
              </div>
              
              <div className="space-y-1.5">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">College / Institution</label>
                 <div className="relative group">
                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                    <input value={formData.college} onChange={e => updateField("college", e.target.value)} placeholder="Enter University Name" required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold placeholder:text-slate-300 transition-all text-sm" />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Academic Year</label>
                    <div className="relative group">
                       <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                       <select value={formData.year} onChange={e => updateField("year", e.target.value)} required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold transition-all appearance-none cursor-pointer text-slate-500 text-sm">
                          <option value="">Select Year</option>
                          <option value="1">1st Year</option>
                          <option value="2">2nd Year</option>
                          <option value="3">3rd Year</option>
                          <option value="4">4th Year</option>
                       </select>
                    </div>
                 </div>
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Department</label>
                    <div className="relative group">
                       <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                       <select value={formData.department} onChange={e => updateField("department", e.target.value)} required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold transition-all appearance-none cursor-pointer text-slate-500 text-sm">
                          <option value="BCA">BCA (Standard)</option>
                          <option value="CS">Computer Science</option>
                          <option value="ENG">Engineering</option>
                       </select>
                    </div>
                 </div>
              </div>
            </div>

            {/* Section 3: Security */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                 <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] whitespace-nowrap">Security Protocol</h3>
                 <div className="h-px w-full bg-slate-100" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Master Password</label>
                    <div className="relative group">
                       <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                       <input type={showPassword ? "text" : "password"} value={formData.password} onChange={e => updateField("password", e.target.value)} placeholder="••••••••" required className="w-full pl-11 pr-11 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold placeholder:text-slate-300 transition-all text-sm" />
                       <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">{showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button>
                    </div>
                 </div>
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Verify Password</label>
                    <div className="relative group">
                       <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                       <input type="password" value={formData.confirmPassword} onChange={e => updateField("confirmPassword", e.target.value)} placeholder="••••••••" required className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-[#4f46e5] focus:bg-white outline-none font-semibold placeholder:text-slate-300 transition-all text-sm" />
                    </div>
                 </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading || isSuccess}
              className="w-full py-4.5 rounded-xl bg-[#4f46e5] text-white font-bold text-base shadow-lg shadow-indigo-100 hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Initializing...</>
              ) : isSuccess ? (
                <><CheckCircle2 className="w-5 h-5" /> Portal Created</>
              ) : (
                "Initialize Account"
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-500 font-semibold text-sm">
            Already registered? <a href="/login" className="text-[#4f46e5] hover:underline">Sign In Now</a>
          </p>
        </div>
      </div>
    </div>
  );
}
