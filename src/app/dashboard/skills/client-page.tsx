"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Project = { id: string; title: string; techStack: string; createdAt: string };

function parseTechStack(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    if (Array.isArray(v)) return v.map(String);
  } catch {}
  return [];
}

export default function SkillsClient() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch("/api/projects", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (!mounted) return;
        setProjects(json || []);
      } catch {}
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const skillCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const t of parseTechStack(p.techStack)) {
        const key = t.trim();
        if (!key) continue;
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
    return counts;
  }, [projects]);

  const topSkills = useMemo(() => {
    const entries = [...skillCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7);
    const max = Math.max(1, ...entries.map(([, c]) => c));
    return entries.map(([name, count]) => ({ name, count, pct: Math.round((count / max) * 100) }));
  }, [skillCounts]);

  const radarData = useMemo(() => topSkills.slice(0, 5).map((s) => ({ skill: s.name, value: s.pct })), [topSkills]);

  const growth = useMemo(() => {
    // lightweight 6 “months” buckets based on project creation time; not perfect but usable UI-first
    const now = new Date();
    const buckets: { month: string; skills: Record<string, number> }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString("default", { month: "short" });
      buckets.push({ month: label, skills: {} });
    }
    for (const p of projects) {
      const pd = new Date(p.createdAt);
      const idx = 5 - (now.getMonth() - pd.getMonth() + 12 * (now.getFullYear() - pd.getFullYear()));
      if (idx < 0 || idx > 5) continue;
      for (const t of parseTechStack(p.techStack)) {
        buckets[idx].skills[t] = (buckets[idx].skills[t] || 0) + 1;
      }
    }
    const top = topSkills.slice(0, 3).map((s) => s.name);
    return buckets.map((b) => ({
      month: b.month,
      ...Object.fromEntries(top.map((t) => [t, b.skills[t] || 0])),
    }));
  }, [projects, topSkills]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Skill Tracker</div>
          <div className="mt-1 text-sm text-slate-600">Skills extracted from your project tech stacks.</div>
        </div>
        <Button variant="outline" onClick={() => navigator.clipboard.writeText(topSkills.map((s) => `- ${s.name}: ${s.pct}%`).join("\n"))}>
          <Download /> Export
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">Radar</div>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "#64748B", fontSize: 12 }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar dataKey="value" stroke="#2563EB" fill="#2563EB" fillOpacity={0.18} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {topSkills.slice(0, 5).map((s) => (
              <Badge key={s.name} variant="secondary" className="bg-slate-100 text-slate-700">{s.name}</Badge>
            ))}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">Top Skills</div>
          <div className="mt-4 space-y-3">
            {topSkills.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="flex items-center justify-between text-sm">
                  <div className="font-medium text-slate-700">{s.name}</div>
                  <div className="text-xs font-semibold text-slate-600">{s.pct}%</div>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-blue-600 transition-all" style={{ width: `${s.pct}%` }} />
                </div>
              </motion.div>
            ))}
            {topSkills.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                Add tech stacks to your projects to see skills here.
              </div>
            ) : null}
          </div>
        </Card>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Skill Growth Timeline (last 6 months)</div>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={growth}>
              <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 12 }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 12 }} />
              <Tooltip />
              {Object.keys(growth?.[0] || {}).filter((k) => k !== "month").map((k, idx) => (
                <Bar key={k} dataKey={k} stackId="a" fill={idx === 0 ? "#2563EB" : idx === 1 ? "#06B6D4" : "#7C3AED"} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

