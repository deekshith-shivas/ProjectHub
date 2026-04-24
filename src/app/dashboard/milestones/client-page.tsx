"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type Project = { id: string; title: string };
type Milestone = { id: string; title: string; dueDate: string; status: "done" | "in_progress" | "todo" };

const KEY = "ph.student.milestones.v1";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function MilestonesClient() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState("");
  const [byProject, setByProject] = useState<Record<string, Milestone[]>>({});

  const [newTitle, setNewTitle] = useState("");
  const [newDue, setNewDue] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadProjects() {
      try {
        const res = await fetch("/api/projects", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (!mounted) return;
        const ps = (json || []).map((p: any) => ({ id: p.id, title: p.title }));
        setProjects(ps);
        setProjectId(ps[0]?.id || "");
      } catch {}
    }
    loadProjects();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem(KEY);
    setByProject(
      safeParse(raw, {
        demo: [
          { id: "m1", title: "Requirements Gathering", dueDate: "2026-01-05", status: "done" },
          { id: "m2", title: "Database Design", dueDate: "2026-01-08", status: "done" },
          { id: "m3", title: "Frontend Development", dueDate: "2026-01-12", status: "done" },
          { id: "m4", title: "Backend API", dueDate: "2026-01-14", status: "done" },
          { id: "m5", title: "AI Model Integration", dueDate: "2026-01-18", status: "in_progress" },
          { id: "m6", title: "Testing & Deployment", dueDate: "2026-01-22", status: "todo" },
        ],
      })
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, JSON.stringify(byProject));
  }, [byProject]);

  const milestones = useMemo(() => byProject[projectId] || byProject.demo || [], [byProject, projectId]);
  const done = milestones.filter((m) => m.status === "done").length;
  const pct = milestones.length === 0 ? 0 : Math.round((done / milestones.length) * 100);

  const add = () => {
    if (!projectId) return toast.message("Create/select a project first.");
    const id = crypto.randomUUID?.() || String(Date.now());
    setByProject((p) => ({
      ...p,
      [projectId]: [
        ...(p[projectId] || []),
        { id, title: newTitle.trim() || "Untitled", dueDate: newDue || new Date().toISOString().slice(0, 10), status: "todo" },
      ],
    }));
    setNewTitle("");
    setNewDue("");
  };

  const markDone = (id: string) => {
    setByProject((p) => ({
      ...p,
      [projectId]: (p[projectId] || milestones).map((m) => (m.id === id ? { ...m, status: "done" } : m)),
    }));
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <div className="text-2xl font-bold text-slate-900 tracking-tight">Project Milestones</div>
        <div className="mt-1 text-sm text-slate-600">Break projects into checkpoints and track progress.</div>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold text-slate-900">Project</div>
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
              {!projects.length ? <option value="">No projects</option> : null}
            </select>
          </div>
          <div className="text-sm text-slate-700">
            {done}/{milestones.length} milestones complete
          </div>
        </div>
        <div className="mt-3">
          <Progress value={pct} className="h-2" />
          <div className="mt-1 text-xs text-slate-500">{pct}%</div>
        </div>
      </Card>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Milestone Timeline</div>
        <div className="mt-4 space-y-3">
          {milestones.map((m) => (
            <Card key={m.id} className="border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-slate-900">{m.title}</div>
                  <div className="mt-1 text-xs text-slate-500">Due: {m.dueDate}</div>
                </div>
                <Badge
                  className={
                    m.status === "done"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : m.status === "in_progress"
                        ? "bg-blue-50 text-blue-700 border border-blue-200"
                        : "bg-slate-50 text-slate-700 border border-slate-200"
                  }
                >
                  {m.status}
                </Badge>
              </div>
              {m.status !== "done" ? (
                <div className="mt-3">
                  <Button variant="outline" onClick={() => markDone(m.id)}>Mark Complete</Button>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </Card>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Add Milestone</div>
        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_180px_120px]">
          <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Title" />
          <Input value={newDue} onChange={(e) => setNewDue(e.target.value)} placeholder="yyyy-MM-dd" />
          <Button onClick={add} className="bg-blue-600 hover:bg-blue-700">Add</Button>
        </div>
      </Card>
    </div>
  );
}

