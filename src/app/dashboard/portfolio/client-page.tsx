"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

type Project = { id: string; title: string; description: string; status: string; techStack: string };

export default function PortfolioClient() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [theme, setTheme] = useState<"blue" | "green" | "purple" | "dark">("blue");
  const [layout, setLayout] = useState<"cards" | "list">("cards");
  const [showSkills, setShowSkills] = useState(true);
  const [showAchievements, setShowAchievements] = useState(true);
  const [showContact, setShowContact] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch("/api/projects", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (!mounted) return;
        setProjects((json || []).filter((p: any) => ["approved", "Approved"].includes(p.status)));
      } catch {}
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const skills = useMemo(() => {
    const s = new Set<string>();
    for (const p of projects) {
      try {
        (JSON.parse(p.techStack || "[]") as string[]).forEach((t) => s.add(t));
      } catch {}
    }
    return [...s].slice(0, 10);
  }, [projects]);

  const palette = useMemo(() => {
    if (theme === "green") return { bg: "from-green-600 to-emerald-500", chip: "bg-green-50 text-green-700 border-green-200" };
    if (theme === "purple") return { bg: "from-violet-600 to-fuchsia-500", chip: "bg-violet-50 text-violet-700 border-violet-200" };
    if (theme === "dark") return { bg: "from-slate-900 to-slate-700", chip: "bg-slate-100 text-slate-700 border-slate-200" };
    return { bg: "from-blue-600 to-cyan-500", chip: "bg-blue-50 text-blue-700 border-blue-200" };
  }, [theme]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Portfolio Builder</div>
          <div className="mt-1 text-sm text-slate-600">Generate a shareable portfolio from your approved projects.</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className="bg-blue-600 hover:bg-blue-700"
            onClick={async () => {
              await navigator.clipboard.writeText("projecthub.app/p/your-name");
              toast.success("Portfolio link copied (placeholder).");
            }}
          >
            Share Portfolio
          </Button>
          <Button variant="outline" onClick={() => toast.message("PDF export is a backend feature.")}>Download PDF</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">Live Preview</div>
          <div className={`mt-4 rounded-2xl border border-slate-200 bg-gradient-to-r ${palette.bg} p-6 text-white`}>
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-2xl bg-white/15 flex items-center justify-center font-bold">ME</div>
              <div className="min-w-0">
                <div className="text-xl font-bold">Student Name</div>
                <div className="text-sm text-white/80">BCA · Computer Science · 3rd Year</div>
              </div>
              <div className="ml-auto">
                <Badge className="bg-white/15 text-white border border-white/20">Views: 142</Badge>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {showSkills ? (
              <div>
                <div className="text-sm font-semibold text-slate-900">Skills</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {skills.length ? skills.map((s) => (
                    <Badge key={s} variant="outline" className={`border ${palette.chip}`}>{s}</Badge>
                  )) : <div className="text-sm text-slate-600">No skills yet.</div>}
                </div>
              </div>
            ) : null}

            <div>
              <div className="text-sm font-semibold text-slate-900">Featured Projects</div>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {projects.slice(0, 4).map((p) => (
                  <Card key={p.id} className="border-slate-200 p-4">
                    <div className="font-semibold text-slate-900 line-clamp-1">{p.title}</div>
                    <div className="mt-1 text-sm text-slate-600 line-clamp-2">{p.description}</div>
                  </Card>
                ))}
                {projects.length === 0 ? (
                  <div className="sm:col-span-2 rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                    No approved projects yet.
                  </div>
                ) : null}
              </div>
            </div>

            {showAchievements ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-semibold text-slate-900">Achievements</div>
                <div className="mt-1 text-sm text-slate-600">12 badges · Level 5 (placeholder)</div>
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">Customize</div>
          <div className="mt-4 space-y-4">
            <div>
              <div className="text-sm font-semibold text-slate-900">Theme</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["blue","green","purple","dark"] as const).map((t) => (
                  <Button key={t} variant={theme === t ? "default" : "outline"} className={theme === t ? "bg-blue-600 hover:bg-blue-700" : ""} onClick={() => setTheme(t)}>
                    {t}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">Layout</div>
              <select className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" value={layout} onChange={(e) => setLayout(e.target.value as any)}>
                <option value="cards">Card View</option>
                <option value="list">List View</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-sm font-semibold text-slate-900">Show Skills</div>
                <Switch checked={showSkills} onCheckedChange={setShowSkills} />
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-sm font-semibold text-slate-900">Show Achievements</div>
                <Switch checked={showAchievements} onCheckedChange={setShowAchievements} />
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-sm font-semibold text-slate-900">Show Contact</div>
                <Switch checked={showContact} onCheckedChange={setShowContact} />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

