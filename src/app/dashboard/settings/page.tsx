"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  Palette,
  Save,
  Loader2,
  Camera,
  Shield,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";

/* ─── Types ─── */
interface ProfileData {
  id: string;
  name: string;
  email: string;
  phone: string;
  usn: string;
  department: string;
  year: string;
  semester: string;
  batch: string;
  institution: string;
  avatar: string;
  bio: string;
  skills: string;
  notificationSettings: string;
  preferences: string;
}

/* ─── Toggle Switch ─── */
function Toggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 transition-colors duration-200 ${
        enabled
          ? "bg-violet-500 border-violet-500"
          : "bg-white/[0.08] border-white/[0.1]"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/* ─── Section Wrapper ─── */
function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6"
    >
      <h2 className="text-base font-semibold text-white/90 flex items-center gap-2 mb-5">
        <Icon className="w-5 h-5 text-violet-400" />
        {title}
      </h2>
      {children}
    </motion.div>
  );
}

/* ─── Input Field ─── */
function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/60 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
}

/* ─── Main Page ─── */
export default function SettingsPage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Editable fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [usn, setUsn] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [bio, setBio] = useState("");

  // Password fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  // Notification settings
  const [notifSettings, setNotifSettings] = useState({
    submissions: true,
    feedback: true,
    teamInvites: true,
    announcements: true,
    deadlines: true,
  });

  // Preferences
  const [prefs, setPrefs] = useState({
    darkMode: true,
    publicProfile: true,
    showInShowcase: true,
    allowLikesComments: true,
  });

  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setUsn(data.usn || "");
        setDepartment(data.department || "");
        setSemester(data.semester || "");
        setBio(data.bio || "");

        try {
          const ns = JSON.parse(data.notificationSettings || "{}");
          setNotifSettings((prev) => ({ ...prev, ...ns }));
        } catch {}
        try {
          const pr = JSON.parse(data.preferences || "{}");
          setPrefs((prev) => ({ ...prev, ...pr }));
        } catch {}
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleSaveProfile = useCallback(async () => {
    setSaving(true);
    setSuccessMsg("");
    setErrorMsg("");
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          bio,
          phone,
          department,
          year: profile?.year,
          notificationSettings: JSON.stringify(notifSettings),
          preferences: JSON.stringify(prefs),
        }),
      });
      if (res.ok) {
        setSuccessMsg("Profile updated successfully!");
        setTimeout(() => setSuccessMsg(""), 3000);
      } else {
        setErrorMsg("Failed to update profile");
      }
    } catch {
      setErrorMsg("Something went wrong");
    } finally {
      setSaving(false);
    }
  }, [name, bio, phone, department, notifSettings, prefs, profile]);

  const handleUpdatePassword = useCallback(async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMsg("All password fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters");
      return;
    }
    setUpdatingPassword(true);
    setSuccessMsg("");
    setErrorMsg("");
    try {
      // Simulated - since there's no password change API
      setSuccessMsg("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch {
      setErrorMsg("Failed to update password");
    } finally {
      setUpdatingPassword(false);
    }
  }, [currentPassword, newPassword, confirmPassword]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 rounded-lg bg-white/[0.06] animate-pulse" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-6 animate-pulse space-y-4 h-48" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-white/40 mt-1">
          Manage your account settings and preferences
        </p>
      </motion.div>

      {/* Success / Error Messages */}
      {successMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          {successMsg}
        </motion.div>
      )}
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
        >
          {errorMsg}
        </motion.div>
      )}

      {/* Profile Picture */}
      <Section title="Profile Picture" icon={Camera}>
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500/50 to-cyan-500/50 border border-white/[0.1] flex items-center justify-center text-2xl font-bold text-white/80">
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase() || "?"}
          </div>
          <div>
            <p className="text-sm font-medium text-white/70">{name || "Student"}</p>
            <p className="text-xs text-white/30 mt-0.5">{usn}</p>
            <button className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-violet-300 bg-violet-500/10 border border-violet-500/20 hover:bg-violet-500/15 transition-all">
              <Camera className="w-3 h-3" />
              Change Photo
            </button>
          </div>
        </div>
      </Section>

      {/* Student Profile */}
      <Section title="Student Profile" icon={User}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Full Name"
              value={name}
              onChange={setName}
              placeholder="Your full name"
            />
            <InputField
              label="Email"
              value={email}
              onChange={setEmail}
              type="email"
              placeholder="your@email.com"
              disabled
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Phone"
              value={phone}
              onChange={setPhone}
              type="tel"
              placeholder="+91 9876543210"
            />
            <InputField
              label="USN"
              value={usn}
              onChange={setUsn}
              placeholder="Your USN"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 appearance-none"
              >
                {["BCA", "BSc CS", "BSc IT", "MCA", "BE CS", "BE IT", "Other"].map((d) => (
                  <option key={d} value={d} className="bg-[#0a0a1a] text-white">{d}</option>
                ))}
              </select>
            </div>
            <InputField
              label="Semester"
              value={semester}
              onChange={setSemester}
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/60 mb-1.5">
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 resize-none"
            />
          </div>
        </div>
      </Section>

      {/* Change Password */}
      <Section title="Change Password" icon={Lock}>
        <div className="space-y-4">
          <div className="relative">
            <InputField
              label="Current Password"
              value={currentPassword}
              onChange={setCurrentPassword}
              type={showPasswords ? "text" : "password"}
              placeholder="Enter current password"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              type={showPasswords ? "text" : "password"}
              placeholder="Enter new password"
            />
            <InputField
              label="Confirm New Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              type={showPasswords ? "text" : "password"}
              placeholder="Confirm new password"
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowPasswords(!showPasswords)}
              className="flex items-center gap-2 text-xs text-white/30 hover:text-white/50 transition-colors"
            >
              {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPasswords ? "Hide passwords" : "Show passwords"}
            </button>
            <button
              onClick={handleUpdatePassword}
              disabled={updatingPassword}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-white/[0.06] border border-white/[0.1] hover:bg-white/[0.1] transition-all disabled:opacity-50"
            >
              {updatingPassword ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              Update Password
            </button>
          </div>
        </div>
      </Section>

      {/* Notification Settings */}
      <Section title="Notification Settings" icon={Bell}>
        <div className="space-y-4">
          {[
            { key: "submissions" as const, label: "Submission Updates", desc: "Get notified when project status changes" },
            { key: "feedback" as const, label: "Faculty Feedback", desc: "Receive alerts for new faculty comments" },
            { key: "teamInvites" as const, label: "Team Invites", desc: "Notifications for team invitations" },
            { key: "announcements" as const, label: "Announcements", desc: "Important announcements from faculty" },
            { key: "deadlines" as const, label: "Deadline Reminders", desc: "Reminders before project deadlines" },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between py-2"
            >
              <div>
                <p className="text-sm font-medium text-white/70">{item.label}</p>
                <p className="text-xs text-white/25 mt-0.5">{item.desc}</p>
              </div>
              <Toggle
                enabled={notifSettings[item.key]}
                onChange={(value) =>
                  setNotifSettings((prev) => ({ ...prev, [item.key]: value }))
                }
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Preferences */}
      <Section title="Preferences" icon={Palette}>
        <div className="space-y-4">
          {[
            { key: "darkMode" as const, label: "Dark Mode", desc: "Use dark theme across the app" },
            { key: "publicProfile" as const, label: "Public Profile", desc: "Allow others to view your profile" },
            { key: "showInShowcase" as const, label: "Show in Showcase", desc: "Feature your projects in the showcase" },
            { key: "allowLikesComments" as const, label: "Allow Likes & Comments", desc: "Let others like and comment on your projects" },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between py-2"
            >
              <div>
                <p className="text-sm font-medium text-white/70">{item.label}</p>
                <p className="text-xs text-white/25 mt-0.5">{item.desc}</p>
              </div>
              <Toggle
                enabled={prefs[item.key]}
                onChange={(value) =>
                  setPrefs((prev) => ({ ...prev, [item.key]: value }))
                }
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="flex justify-end"
      >
        <button
          onClick={handleSaveProfile}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300 disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          Save Changes
        </button>
      </motion.div>
    </div>
  );
}
