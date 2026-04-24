"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Shield,
  Users,
  GraduationCap,
  Cloud,
  ArrowRight,
  CheckCircle2,
  X,
  Loader2,
  Sparkles
} from "lucide-react";

/* ─── Premium 3D Elements ─── */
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
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10], rotate: [0, 90, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] right-[10%]"
      >
        <Sphere3D size="280px" color="rgba(255,255,255,0.15)" />
      </motion.div>
      <motion.div
        animate={{ y: [30, -30, 30], x: [20, -20, 20] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[20%] left-[5%]"
      >
        <Sphere3D size="180px" color="rgba(255,255,255,0.1)" />
      </motion.div>
      
      {/* 3D Cube approximated with CSS */}
      <motion.div
        animate={{ rotateY: 360, rotateX: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-[40%] w-16 h-16"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-white/10 border border-white/20 backdrop-blur-sm" style={{ transform: "translateZ(32px)" }} />
        <div className="absolute inset-0 bg-white/5 border border-white/20 backdrop-blur-sm" style={{ transform: "rotateY(90deg) translateZ(32px)" }} />
        <div className="absolute inset-0 bg-white/5 border border-white/20 backdrop-blur-sm" style={{ transform: "rotateX(90deg) translateZ(32px)" }} />
      </motion.div>
    </div>
  );
}

const roles = [
  { value: "student", label: "Student" },
  { value: "faculty", label: "Faculty" },
  { value: "admin", label: "Admin" }
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("student");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: selectedRole }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Access denied. Verification failed.");
        setIsLoading(false);
        return;
      }

      localStorage.setItem("ph_role", data.user.role);
      localStorage.setItem("ph_name", data.user.name);
      localStorage.setItem("ph_userId", data.user.id);

      setIsSuccess(true);
      setTimeout(() => router.push(data.redirect), 1200);
    } catch {
      setError("Synchronisation error. Check terminal connection.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* ═══════════ LEFT PANEL ═══════════ */}
      <div className="hidden lg:flex lg:w-[45%] relative bg-gradient-to-br from-[#4f46e5] to-[#a855f7] p-16 flex-col justify-between overflow-hidden">
        <FloatingShapes />
        
        {/* Logo Section */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-[#4f46e5]" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">Project<span className="opacity-80">Hub</span></span>
        </div>

        {/* Hero Text */}
        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-white leading-tight mb-8"
          >
            Access Your <br />
            Project <span className="text-indigo-200">Workspace</span>
          </motion.h1>
          <div className="w-16 h-1 bg-white/30 rounded-full mb-12" />
        </div>

        {/* Feature Icons Section */}
        <div className="relative z-10 grid grid-cols-1 gap-8">
           {[
             { icon: Shield, title: "Secure Login" },
             { icon: Users, title: "Role-Based Access" },
             { icon: Cloud, title: "Manage Projects Efficiently" }
           ].map((f, i) => (
             <div key={i} className="flex items-center gap-5">
                <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                   <f.icon className="w-5 h-5" />
                </div>
                <span className="text-white font-bold text-lg">{f.title}</span>
             </div>
           ))}
        </div>
      </div>

      {/* ═══════════ RIGHT PANEL ═══════════ */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32 bg-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md mx-auto"
        >
          {/* Header */}
          <div className="mb-10 text-center lg:text-left">
             <a href="/" className="inline-flex items-center gap-2 text-slate-400 font-semibold hover:text-[#4f46e5] transition-colors mb-6 group">
                <ArrowRight className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" /> Back to Home
             </a>
             
             <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
                <div className="w-10 h-10 bg-[#4f46e5] rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-slate-900">ProjectHub</span>
             </div>
          </div>

          {/* Role Segmented Controller */}
          <div className="bg-slate-100 p-1 rounded-2xl flex mb-12 relative">
             <div 
               className="absolute top-1 h-[calc(100%-8px)] bg-white rounded-xl shadow-sm transition-all duration-300"
               style={{ 
                 width: "calc(33.33% - 4px)", 
                 left: `calc(2px + ${roles.findIndex(r => r.value === selectedRole) * 33.33}%)`
               }}
             />
             {roles.map((role) => (
                <button
                  key={role.value}
                  onClick={() => setSelectedRole(role.value)}
                  className={`relative z-10 flex-1 py-2.5 text-sm font-bold transition-colors duration-300 ${
                    selectedRole === role.value ? "text-[#4f46e5]" : "text-slate-500"
                  }`}
                >
                  {role.label}
                </button>
             ))}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 font-semibold text-sm"
              >
                <X className="w-4 h-4" /> {error}
              </motion.div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative transition-all group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                <input 
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-12 pr-6 py-3.5 rounded-xl bg-white border-2 border-slate-100 outline-none focus:border-[#4f46e5] text-slate-900 font-semibold transition-all placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password Credentials</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#4f46e5]" />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-20 py-3.5 rounded-xl bg-white border-2 border-slate-100 outline-none focus:border-[#4f46e5] text-slate-900 font-semibold transition-all placeholder:text-slate-300"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-[#4f46e5] text-[10px] font-bold uppercase tracking-wider hover:bg-indigo-100"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
               <button type="button" className="text-sm font-semibold text-[#4f46e5] hover:underline">Forgot Password?</button>
            </div>

            <button 
              type="submit"
              disabled={isLoading || isSuccess}
              className="w-full py-4.5 rounded-xl bg-[#4f46e5] text-white font-bold text-base shadow-lg shadow-indigo-100 hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Verifying...</>
              ) : isSuccess ? (
                <><CheckCircle2 className="w-5 h-5" /> Portal Open</>
              ) : (
                "Login to Workspace"
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-10 text-center">
             <p className="text-slate-500 font-semibold text-sm">Don't have an account? <a href="/signup" className="text-[#4f46e5] hover:underline">Sign Up</a></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
