"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { loadPeerReviews, savePeerReviews, type PeerReview } from "@/lib/local-store/peer-review";
import { Star } from "lucide-react";
import { toast } from "sonner";

const criteria = ["Code Quality", "Documentation", "Innovation", "Presentation", "Practicality"] as const;

function StarRow({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const v = i + 1;
        const filled = v <= value;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`size-9 rounded-xl border transition ${
              filled ? "border-amber-200 bg-amber-50 text-amber-700" : "border-slate-200 bg-white text-slate-400 hover:bg-slate-50"
            }`}
            aria-label={`Rate ${v}`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

export default function PeerReviewClient() {
  const [tab, setTab] = useState<"assigned" | "completed" | "received">("assigned");
  const [items, setItems] = useState<PeerReview[]>([]);
  const [active, setActive] = useState<PeerReview | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [strengths, setStrengths] = useState("");
  const [improvements, setImprovements] = useState("");
  const [suggestions, setSuggestions] = useState("");

  useEffect(() => {
    setItems(loadPeerReviews());
  }, []);
  useEffect(() => {
    savePeerReviews(items);
  }, [items]);

  const assigned = useMemo(() => items.filter((i) => i.status === "assigned"), [items]);
  const completed = useMemo(() => items.filter((i) => i.status === "completed"), [items]);
  const received = useMemo(
    () => [
      {
        id: "recv1",
        projectTitle: "Database Management System",
        author: "Priya Patel",
        tech: ["PostgreSQL", "Django"],
        dueDate: "2026-01-01",
        status: "completed" as const,
        ratings: { overall: 4 },
        strengths: "Great structure and clear schema design.",
        improvements: "Add more screenshots and deployment steps.",
        suggestions: "Consider adding tests.",
        createdAt: new Date().toISOString(),
      },
    ],
    []
  );

  const list = tab === "assigned" ? assigned : tab === "completed" ? completed : received;

  const startReview = (r: PeerReview) => {
    setActive(r);
    setRatings(Object.fromEntries(criteria.map((c) => [c, 4])));
    setStrengths("");
    setImprovements("");
    setSuggestions("");
  };

  const overall = useMemo(() => {
    const vals = criteria.map((c) => ratings[c] || 0);
    const sum = vals.reduce((a, b) => a + b, 0);
    return vals.every((v) => v > 0) ? Number((sum / vals.length).toFixed(1)) : 0;
  }, [ratings]);

  const submit = () => {
    if (!active) return;
    setItems((prev) =>
      prev.map((x) =>
        x.id === active.id
          ? { ...x, status: "completed", ratings, strengths, improvements, suggestions }
          : x
      )
    );
    setActive(null);
    toast.success("Peer review submitted!");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Peer Review Hub</div>
          <div className="mt-1 text-sm text-slate-600">Review peers and learn from their work.</div>
        </div>
        <Button variant="outline" onClick={() => toast.message("Find-to-review needs a backend matcher; UI-first for now.")}>
          Find to Review
        </Button>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList className="bg-white border border-slate-200">
          <TabsTrigger value="assigned">Assigned ({assigned.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
          <TabsTrigger value="received">Received ({received.length})</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">Queue</div>
          <div className="mt-4 space-y-3">
            {list.map((r, idx) => (
              <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06 }}>
                <Card className="border-slate-200 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900">{r.projectTitle}</div>
                      <div className="mt-1 text-sm text-slate-600">by {r.author}</div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {r.tech.map((t) => (
                          <Badge key={t} variant="secondary" className="bg-slate-100 text-slate-700">{t}</Badge>
                        ))}
                      </div>
                      <div className="mt-2 text-xs text-slate-500">Due: {r.dueDate}</div>
                    </div>
                    <Badge className={r.status === "assigned" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-green-50 text-green-700 border border-green-200"}>
                      {r.status === "assigned" ? "Awaiting Review" : "Completed"}
                    </Badge>
                  </div>
                  {tab === "assigned" ? (
                    <div className="mt-4">
                      <Button onClick={() => startReview(r)} className="bg-blue-600 hover:bg-blue-700">
                        Start Review →
                      </Button>
                    </div>
                  ) : null}
                </Card>
              </motion.div>
            ))}
            {list.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                Nothing here yet.
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">Review Form</div>
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="mt-4 space-y-4"
              >
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-semibold text-slate-900">{active.projectTitle}</div>
                  <div className="text-sm text-slate-600">by {active.author}</div>
                </div>

                {criteria.map((c) => (
                  <div key={c} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-slate-900">{c}</div>
                      <div className="text-xs font-semibold text-slate-600">{ratings[c] || 0}/5</div>
                    </div>
                    <StarRow value={ratings[c] || 0} onChange={(v) => setRatings((p) => ({ ...p, [c]: v }))} />
                  </div>
                ))}

                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="text-sm font-semibold text-slate-900">Overall Rating</div>
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Star className="size-4 text-amber-500" /> {overall}/5.0
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-slate-900">Strengths</div>
                  <Textarea value={strengths} onChange={(e) => setStrengths(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-slate-900">Improvements</div>
                  <Textarea value={improvements} onChange={(e) => setImprovements(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-slate-900">Suggestions</div>
                  <Textarea value={suggestions} onChange={(e) => setSuggestions(e.target.value)} />
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setActive(null)}>Cancel</Button>
                  <Button onClick={submit} className="bg-blue-600 hover:bg-blue-700">Submit Review</Button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-600">
                Select an assigned project to start reviewing.
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </div>
  );
}

