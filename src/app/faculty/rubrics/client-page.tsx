"use client";

import { useEffect, useMemo, useState } from "react";
import { ClipboardList, Plus, Trash2, Copy, Pencil, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type RubricLevel = "excellent" | "good" | "avg" | "poor";

type RubricCriterion = {
  id: string;
  name: string;
  max: number;
  levels: Record<RubricLevel, number>;
};

type Rubric = {
  id: string;
  name: string;
  maxScore: number;
  createdAt: string;
  usedCount: number;
  criteria: RubricCriterion[];
};

type GradeRow = {
  id: string;
  studentName: string;
  projectTitle: string;
  rubricName: string;
  scoreText: string;
  letter: string;
  createdAt: string;
};

type ProjectLite = {
  id: string;
  title: string;
  student: { name: string; department: string };
};

const LS_RUBRICS = "ph.faculty.rubrics.v1";
const LS_GRADES = "ph.faculty.grades.v1";

function letterGrade(score: number, max: number) {
  const pct = max <= 0 ? 0 : (score / max) * 100;
  if (pct >= 92) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C+";
  if (pct >= 40) return "C";
  if (pct >= 30) return "D";
  return "F";
}

function seedRubrics(): Rubric[] {
  const now = new Date().toISOString();
  return [
    {
      id: "rubric-final",
      name: "BCA Final Year Project Rubric",
      maxScore: 50,
      createdAt: now,
      usedCount: 12,
      criteria: [
        { id: "c1", name: "Code Quality & Structure", max: 15, levels: { excellent: 15, good: 12, avg: 8, poor: 4 } },
        { id: "c2", name: "Documentation & README", max: 10, levels: { excellent: 10, good: 8, avg: 5, poor: 2 } },
        { id: "c3", name: "Innovation & Creativity", max: 10, levels: { excellent: 10, good: 8, avg: 5, poor: 2 } },
        { id: "c4", name: "UI/UX Design", max: 8, levels: { excellent: 8, good: 6, avg: 4, poor: 2 } },
        { id: "c5", name: "Presentation & Demo", max: 7, levels: { excellent: 7, good: 5, avg: 3, poor: 1 } },
      ],
    },
    {
      id: "rubric-mini",
      name: "Mini Project Rubric",
      maxScore: 20,
      createdAt: now,
      usedCount: 8,
      criteria: [
        { id: "m1", name: "Core Functionality", max: 8, levels: { excellent: 8, good: 6, avg: 4, poor: 2 } },
        { id: "m2", name: "UI/UX", max: 5, levels: { excellent: 5, good: 4, avg: 3, poor: 1 } },
        { id: "m3", name: "Code Quality", max: 5, levels: { excellent: 5, good: 4, avg: 3, poor: 1 } },
        { id: "m4", name: "Docs", max: 2, levels: { excellent: 2, good: 2, avg: 1, poor: 0 } },
      ],
    },
  ];
}

export default function FacultyRubricsClient({ facultyId }: { facultyId: string }) {
  const [rubrics, setRubrics] = useState<Rubric[]>([]);
  const [grades, setGrades] = useState<GradeRow[]>([]);
  const [projects, setProjects] = useState<ProjectLite[]>([]);

  const [openRubric, setOpenRubric] = useState(false);
  const [editing, setEditing] = useState<Rubric | null>(null);
  const [rubricName, setRubricName] = useState("");
  const [maxScore, setMaxScore] = useState(50);
  const [criteria, setCriteria] = useState<RubricCriterion[]>([]);

  const [openGrade, setOpenGrade] = useState(false);
  const [gradeProjectId, setGradeProjectId] = useState<string>("");
  const [selectedRubricId, setSelectedRubricId] = useState<string>("");
  const [selectedLevels, setSelectedLevels] = useState<Record<string, RubricLevel>>({});
  const [overall, setOverall] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_RUBRICS);
      const rawG = localStorage.getItem(LS_GRADES);
      setRubrics(raw ? JSON.parse(raw) : seedRubrics());
      setGrades(rawG ? JSON.parse(rawG) : []);
    } catch {
      setRubrics(seedRubrics());
      setGrades([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_RUBRICS, JSON.stringify(rubrics));
    } catch {}
  }, [rubrics]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_GRADES, JSON.stringify(grades));
    } catch {}
  }, [grades]);

  useEffect(() => {
    let mounted = true;
    async function loadProjects() {
      try {
        const res = await fetch(`/api/explore?userId=${encodeURIComponent(facultyId)}&sort=latest`, { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setProjects((json || []).map((p: any) => ({ id: p.id, title: p.title, student: { name: p.student?.name, department: p.student?.department } })));
      } catch {
        if (!mounted) return;
        setProjects([]);
      }
    }
    loadProjects();
    return () => {
      mounted = false;
    };
  }, [facultyId]);

  const openCreate = () => {
    setEditing(null);
    setRubricName("");
    setMaxScore(50);
    setCriteria([
      { id: crypto.randomUUID?.() || "c1", name: "Code Quality", max: 10, levels: { excellent: 10, good: 8, avg: 5, poor: 2 } },
    ]);
    setOpenRubric(true);
  };

  const openEdit = (r: Rubric) => {
    setEditing(r);
    setRubricName(r.name);
    setMaxScore(r.maxScore);
    setCriteria(r.criteria);
    setOpenRubric(true);
  };

  const saveRubric = () => {
    const now = new Date().toISOString();
    const r: Rubric = {
      id: editing?.id || (crypto.randomUUID?.() || String(Date.now())),
      name: rubricName.trim() || "Untitled Rubric",
      maxScore,
      createdAt: editing?.createdAt || now,
      usedCount: editing?.usedCount || 0,
      criteria,
    };
    setRubrics((prev) => {
      const exists = prev.find((x) => x.id === r.id);
      return exists ? prev.map((x) => (x.id === r.id ? r : x)) : [r, ...prev];
    });
    setOpenRubric(false);
  };

  const duplicate = (r: Rubric) => {
    const copy: Rubric = { ...r, id: crypto.randomUUID?.() || String(Date.now()), name: `${r.name} (Copy)`, usedCount: 0, createdAt: new Date().toISOString() };
    setRubrics((prev) => [copy, ...prev]);
  };

  const remove = (id: string) => setRubrics((prev) => prev.filter((r) => r.id !== id));

  const activeRubric = useMemo(() => rubrics.find((r) => r.id === selectedRubricId) || null, [rubrics, selectedRubricId]);

  const gradeSummary = useMemo(() => {
    if (!activeRubric) return { total: 0, max: 0, letter: "—" };
    const total = activeRubric.criteria.reduce((acc, c) => acc + c.levels[selectedLevels[c.id] || "good"], 0);
    const max = activeRubric.maxScore;
    return { total, max, letter: letterGrade(total, max) };
  }, [activeRubric, selectedLevels]);

  const saveGrade = async (notify: boolean) => {
    const project = projects.find((p) => p.id === gradeProjectId);
    if (!project || !activeRubric) return;
    setSaving(true);
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: project.id,
          rating: Math.max(1, Math.min(5, Math.round((gradeSummary.total / Math.max(1, gradeSummary.max)) * 5))),
          content: `Rubric: ${activeRubric.name}\nScore: ${gradeSummary.total}/${gradeSummary.max} (${gradeSummary.letter})\n\n${overall}`,
        }),
      });

      // Use existing evaluations endpoint to update project + notify student (always notifies)
      if (notify) {
        await fetch("/api/evaluations", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: project.id,
            status: "Approved",
            feedback: `Grade: ${gradeSummary.letter} (${gradeSummary.total}/${gradeSummary.max}). ${overall}`,
            grade: String(gradeSummary.total),
          }),
        });
      }

      setGrades((prev) => [
        {
          id: crypto.randomUUID?.() || String(Date.now()),
          studentName: project.student.name,
          projectTitle: project.title,
          rubricName: activeRubric.name,
          scoreText: `${gradeSummary.total}/${gradeSummary.max}`,
          letter: gradeSummary.letter,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setRubrics((prev) => prev.map((r) => (r.id === activeRubric.id ? { ...r, usedCount: r.usedCount + 1 } : r)));
      setOpenGrade(false);
      toast.success(notify ? "Grade saved and student notified." : "Grade saved.");
    } catch {
      toast.error("Failed to save grade.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">Grading & Rubrics</div>
          <div className="mt-1 text-sm text-slate-600">Create rubrics and evaluate student projects fairly</div>
        </div>
        <Button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700">
          <Plus /> Create
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">My Rubrics</div>
            <Badge variant="outline" className="border-slate-200 text-slate-600">{rubrics.length}</Badge>
          </div>

          <div className="mt-4 space-y-3">
            {rubrics.map((r) => (
              <div key={r.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="size-4 text-slate-500" />
                      <div className="truncate font-semibold text-slate-900">{r.name}</div>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {r.criteria.length} criteria · Used {r.usedCount} times · Created {new Date(r.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                    Max {r.maxScore}
                  </Badge>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => openEdit(r)}><Pencil /> Edit</Button>
                  <Button variant="outline" size="sm" onClick={() => duplicate(r)}><Copy /> Duplicate</Button>
                  <Button variant="outline" size="sm" onClick={() => remove(r.id)}><Trash2 /> Delete</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Recent Grades</div>
            <Button variant="outline" onClick={() => setOpenGrade(true)}>Grade Project</Button>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-5 gap-2 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-500">
              <div className="col-span-2">Student</div>
              <div>Rubric</div>
              <div>Score</div>
              <div>Grade</div>
            </div>
            <div className="divide-y divide-slate-200 bg-white">
              {grades.slice(0, 6).map((g) => (
                <div key={g.id} className="grid grid-cols-5 gap-2 px-4 py-3 text-sm">
                  <div className="col-span-2 truncate font-medium text-slate-900">{g.studentName}</div>
                  <div className="truncate text-slate-600">{g.rubricName}</div>
                  <div className="text-slate-700">{g.scoreText}</div>
                  <Badge
                    className={
                      g.letter.startsWith("A")
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : g.letter.startsWith("B")
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : g.letter.startsWith("C")
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                    }
                  >
                    {g.letter}
                  </Badge>
                </div>
              ))}
              {grades.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-600">No grades yet.</div>
              ) : null}
            </div>
          </div>
        </Card>
      </div>

      <Dialog open={openRubric} onOpenChange={setOpenRubric}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Rubric" : "Create Rubric"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Rubric Name</div>
                <Input value={rubricName} onChange={(e) => setRubricName(e.target.value)} placeholder="BCA Final Year Project Rubric" />
              </div>
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Max Score</div>
                <Input value={String(maxScore)} onChange={(e) => setMaxScore(Number(e.target.value) || 0)} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Criteria</div>
              <div className="space-y-2">
                {criteria.map((c, idx) => (
                  <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-slate-900">{idx + 1}.</div>
                      <Input
                        value={c.name}
                        onChange={(e) => setCriteria((prev) => prev.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))}
                        placeholder="Criterion name"
                      />
                      <Input
                        className="w-24"
                        value={String(c.max)}
                        onChange={(e) =>
                          setCriteria((prev) => prev.map((x) => (x.id === c.id ? { ...x, max: Number(e.target.value) || 0 } : x)))
                        }
                      />
                      <Button variant="outline" size="icon" onClick={() => setCriteria((prev) => prev.filter((x) => x.id !== c.id))} aria-label="Remove">
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-4 text-xs">
                      {(["excellent", "good", "avg", "poor"] as const).map((k) => (
                        <label key={k} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                          <span className="font-semibold text-slate-700">
                            {k === "avg" ? "Average" : k[0].toUpperCase() + k.slice(1)}
                          </span>
                          <input
                            className="ml-2 w-12 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
                            value={String(c.levels[k])}
                            onChange={(e) => {
                              const v = Number(e.target.value) || 0;
                              setCriteria((prev) =>
                                prev.map((x) => (x.id === c.id ? { ...x, levels: { ...x.levels, [k]: v } } : x))
                              );
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                onClick={() =>
                  setCriteria((prev) => [
                    ...prev,
                    {
                      id: crypto.randomUUID?.() || String(Date.now()),
                      name: "New Criterion",
                      max: 10,
                      levels: { excellent: 10, good: 8, avg: 5, poor: 2 },
                    },
                  ])
                }
              >
                <Plus /> Add Criteria
              </Button>
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" onClick={() => setOpenRubric(false)}>Cancel</Button>
              <Button onClick={saveRubric} className="bg-blue-600 hover:bg-blue-700">Save Rubric</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={openGrade} onOpenChange={setOpenGrade}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Grade Project</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Project</div>
                <select
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                  value={gradeProjectId}
                  onChange={(e) => setGradeProjectId(e.target.value)}
                >
                  <option value="">Select project…</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} — {p.student.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Rubric</div>
                <select
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                  value={selectedRubricId}
                  onChange={(e) => {
                    setSelectedRubricId(e.target.value);
                    setSelectedLevels({});
                  }}
                >
                  <option value="">Select rubric…</option>
                  {rubrics.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {activeRubric ? (
              <Card className="border-slate-200 p-4">
                <div className="space-y-3">
                  {activeRubric.criteria.map((c) => (
                    <div key={c.id} className="grid gap-2 sm:grid-cols-[1fr_180px] sm:items-center">
                      <div className="text-sm font-semibold text-slate-900">{c.name}</div>
                      <select
                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                        value={selectedLevels[c.id] || "good"}
                        onChange={(e) => setSelectedLevels((prev) => ({ ...prev, [c.id]: e.target.value as any }))}
                      >
                        <option value="excellent">Excellent ({c.levels.excellent})</option>
                        <option value="good">Good ({c.levels.good})</option>
                        <option value="avg">Average ({c.levels.avg})</option>
                        <option value="poor">Poor ({c.levels.poor})</option>
                      </select>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-slate-900">Summary</div>
                    <Badge variant="outline" className="border-slate-200 text-slate-700">
                      <Star className="mr-1 size-3 text-amber-600" /> {gradeSummary.letter}
                    </Badge>
                  </div>
                  <div className="mt-2 text-sm text-slate-700">
                    Total: <span className="font-semibold">{gradeSummary.total}/{gradeSummary.max}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                      style={{ width: `${Math.round((gradeSummary.total / Math.max(1, gradeSummary.max)) * 100)}%` }}
                    />
                  </div>
                </div>
              </Card>
            ) : null}

            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Overall Comments</div>
              <Textarea value={overall} onChange={(e) => setOverall(e.target.value)} placeholder="Great project! Improve UI for A grade…" className="min-h-[120px]" />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={() => setOpenGrade(false)}>Cancel</Button>
              <Button
                variant="outline"
                disabled={saving || !gradeProjectId || !activeRubric}
                onClick={() => saveGrade(false)}
              >
                {saving ? "Saving…" : "Save Grade"}
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                disabled={saving || !gradeProjectId || !activeRubric}
                onClick={() => saveGrade(true)}
              >
                {saving ? "Saving…" : "Save & Notify Student"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

