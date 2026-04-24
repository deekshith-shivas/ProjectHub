"use client";

import { useEffect, useState } from "react";
import { Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function FacultySettingsClient() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [specialization, setSpecialization] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/faculty/profile", { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setProfile(json);
        setSpecialization(json?.specialization || "");
        setBio(json?.bio || "");
      } catch {
        if (!mounted) return;
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      // API exists for GET only in this repo; keep UX and warn.
      toast.message("Profile saving isn’t wired yet in this build.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-semibold tracking-tight text-slate-900">Profile Settings</div>
        <div className="mt-1 text-sm text-slate-600">Manage your faculty profile</div>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-700 font-semibold">
            {(profile?.name || "F")
              .split(" ")
              .filter(Boolean)
              .map((n: string) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-lg font-semibold text-slate-900">{profile?.name || (loading ? "Loading…" : "Faculty")}</div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <Badge className="bg-slate-900 text-white hover:bg-slate-900">FACULTY</Badge>
              <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                {profile?.department || "Department"}
              </Badge>
              <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                {profile?.role || "reviewer"}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-slate-200 p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input value={profile?.name || ""} disabled />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input value={profile?.email || ""} disabled />
          </div>
          <div className="space-y-2">
            <Label>Department</Label>
            <Input value={profile?.department || ""} disabled />
          </div>
          <div className="space-y-2">
            <Label>Designation</Label>
            <Input value={profile?.role || ""} disabled />
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Specialization</Label>
            <Input value={specialization} onChange={(e) => setSpecialization(e.target.value)} placeholder="AI/ML, Computer Vision" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Bio</Label>
            <Textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell students about yourself…" className="min-h-[120px]" />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500">Email/department are locked in this build.</div>
          <Button onClick={save} disabled={saving}>
            <Shield /> {saving ? "Saving…" : "Save Changes"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

