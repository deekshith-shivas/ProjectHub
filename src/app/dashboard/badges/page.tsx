"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, Flame, Lock, Sparkles, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type BadgeRow = {
  key: string;
  name: string;
  icon: string;
  description: string;
  requirement: string;
  earned: boolean;
  earnedAt?: string | null;
};

type BadgesData = {
  points: number;
  level: string;
  nextLevel: string;
  progressToNext: number;
  badges: BadgeRow[];
  earnedCount: number;
  totalBadges: number;
  pointsLog: Array<{ id: string; points: number; reason: string; createdAt: string }>;
};

function confettiToast(text: string) {
  toast.success(text);
}

export default function BadgesPage() {
  const [data, setData] = useState<BadgesData | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<BadgeRow | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch("/api/badges", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as BadgesData;
        if (!mounted) return;
        setData(json);
      } finally {
        // no-op
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const earned = useMemo(() => (data?.badges || []).filter((b) => b.earned), [data?.badges]);
  const locked = useMemo(() => (data?.badges || []).filter((b) => !b.earned), [data?.badges]);

  const streakDays = 7; // placeholder until an activity API exists
  const progress = Math.max(0, Math.min(100, data?.progressToNext || 0));

  if (!data) {
    return (
      <div className="space-y-6">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Achievements & Badges</div>
          <div className="mt-1 text-sm text-slate-600">Loading achievement data…</div>
        </div>
        <Card className="border-slate-200 p-10 text-center text-sm text-slate-600">No data available.</Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <div>
        <div className="text-2xl font-bold text-slate-900 tracking-tight">Achievements & Badges</div>
        <div className="mt-1 text-sm text-slate-600">Gamify your progress and unlock milestones.</div>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Trophy className="size-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">Level</div>
              <div className="text-lg font-bold text-slate-900">{data.level}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Award className="size-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">Badges</div>
              <div className="text-lg font-bold text-slate-900">
                {data.earnedCount}/{data.totalBadges}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
              <Flame className="size-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">Streak</div>
              <div className="text-lg font-bold text-slate-900">{streakDays} days</div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{progress}% to {data.nextLevel}</span>
            <span>{data.points} XP</span>
          </div>
          <Progress value={progress} className="mt-2 h-2" />
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Earned</div>
            <Badge variant="outline" className="border-slate-200 text-slate-600">{earned.length}</Badge>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {earned.map((b, i) => (
              <motion.button
                key={b.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => {
                  setActive(b);
                  setOpen(true);
                }}
                className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-center hover:shadow-sm"
              >
                <div className="text-2xl">{b.icon}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-900 line-clamp-2">
                  {b.name}
                </div>
              </motion.button>
            ))}
            {earned.length === 0 ? (
              <div className="col-span-3 sm:col-span-5 rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                No badges earned yet.
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Locked</div>
            <Badge variant="outline" className="border-slate-200 text-slate-600">{locked.length}</Badge>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {locked.slice(0, 15).map((b, i) => (
              <motion.button
                key={b.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => {
                  setActive(b);
                  setOpen(true);
                }}
                className="relative rounded-2xl border border-slate-200 bg-white p-3 text-center opacity-60 hover:opacity-100"
              >
                <Lock className="absolute right-2 top-2 size-3 text-slate-400" />
                <div className="text-2xl grayscale">{b.icon}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-700 line-clamp-2">
                  {b.name}
                </div>
              </motion.button>
            ))}
          </div>
        </Card>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Recent Unlocks</div>
        <div className="mt-4 space-y-2">
          {earned.slice(0, 3).map((b) => (
            <div key={b.key} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">Unlocked “{b.name}”</div>
                  <div className="text-xs text-slate-500">{b.earnedAt ? new Date(b.earnedAt).toLocaleString() : "Recently"}</div>
                </div>
              </div>
              <div className="text-2xl">{b.icon}</div>
            </div>
          ))}
          {earned.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
              Unlock your first badge by submitting a project.
            </div>
          ) : null}
        </div>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Badge Details</DialogTitle>
          </DialogHeader>
          {active ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-lg font-bold text-slate-900">{active.name}</div>
                  <div className="mt-1 text-sm text-slate-600">{active.earned ? active.description : active.requirement}</div>
                </div>
                <div className="text-3xl">{active.icon}</div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={async () => {
                    await navigator.clipboard.writeText(`Achievement unlocked: ${active.name} ${active.icon}`);
                    confettiToast("Copied to clipboard!");
                  }}
                >
                  Share
                </Button>
                <Button onClick={() => setOpen(false)} className="bg-blue-600 hover:bg-blue-700">
                  Close
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
