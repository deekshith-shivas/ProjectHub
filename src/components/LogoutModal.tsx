"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

/* ── Reusable Logout Confirmation Modal ─────────────────────────────────── */
export function LogoutModal({ onCancel }: { onCancel: () => void }) {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  const confirmLogout = async () => {
    setLeaving(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (err) {
      console.error("Logout error", err);
    }
    // Clear all session data
    localStorage.removeItem("ph_role");
    localStorage.removeItem("ph_name");
    localStorage.removeItem("ph_studentId");
    setTimeout(() => router.push("/login"), 800);
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        animation: "fadeIn .2s ease",
      }}
      onClick={onCancel}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#13131f,#1c1c2e)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "20px", padding: "2.2rem 2.5rem",
          width: "90%", maxWidth: "400px", textAlign: "center",
          animation: "slideUp .25s ease", boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Icon */}
        <div style={{
          width: "64px", height: "64px", margin: "0 auto 1.2rem",
          borderRadius: "50%", background: "rgba(248,113,113,0.12)",
          border: "1px solid rgba(248,113,113,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.6rem",
        }}>
          {leaving ? "👋" : "🚪"}
        </div>

        <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#fff", marginBottom: ".5rem", fontFamily: "inherit" }}>
          {leaving ? "Logging out..." : "Confirm Logout"}
        </h3>
        <p style={{ fontSize: ".875rem", color: "rgba(255,255,255,0.45)", marginBottom: "1.8rem", lineHeight: 1.6 }}>
          {leaving
            ? "Clearing your session and redirecting to login..."
            : "Are you sure you want to logout from ProjectHub? Your session will be ended."}
        </p>

        {!leaving && (
          <div style={{ display: "flex", gap: ".8rem", justifyContent: "center" }}>
            <button
              onClick={onCancel}
              style={{
                padding: ".7rem 1.6rem", borderRadius: "10px", fontWeight: 600,
                fontSize: ".85rem", cursor: "pointer", border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.7)",
                transition: "all .2s", fontFamily: "inherit",
              }}
              onMouseOver={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
              onMouseOut={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
            >
              Stay Logged In
            </button>
            <button
              onClick={confirmLogout}
              style={{
                padding: ".7rem 1.6rem", borderRadius: "10px", fontWeight: 600,
                fontSize: ".85rem", cursor: "pointer", border: "none",
                background: "linear-gradient(135deg,#ef4444,#dc2626)",
                color: "#fff", transition: "all .2s", fontFamily: "inherit",
                boxShadow: "0 4px 16px rgba(239,68,68,0.35)",
              }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(239,68,68,0.5)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 16px rgba(239,68,68,0.35)"; }}
            >
              <i className="fas fa-sign-out-alt" style={{ marginRight: ".4rem" }}></i>
              Yes, Logout
            </button>
          </div>
        )}

        {leaving && (
          <div style={{ display: "flex", justifyContent: "center", gap: ".35rem" }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                width: "8px", height: "8px", borderRadius: "50%",
                background: "#ef4444", animation: `dot ${0.9}s ease-in-out ${i*0.2}s infinite alternate`,
              }} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px) scale(.96) } to { opacity:1; transform:translateY(0) scale(1) } }
        @keyframes dot { from { opacity:.3; transform:scale(.7) } to { opacity:1; transform:scale(1) } }
      `}</style>
    </div>
  );
}

/* ── Theme Hook ─────────────────────────────────────────────────────────── */
export function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("ph_theme") !== "light";
    }
    return true;
  });

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("ph_theme", next ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  return { isDark, toggleTheme };
}
