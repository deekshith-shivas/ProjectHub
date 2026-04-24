"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type Idea = {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  votes: number;
  comments: number;
  pinned: boolean;
  author: string;
  createdAt: string;
};

const KEY = "ph.student.ideas.v1";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function IdeasClient() {
  const [filter, setFilter] = useState<"trending" | "latest" | "voted" | "pinned">("trending");
  const [category, setCategory] = useState("All");
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Idea[]>([]);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [cat, setCat] = useState("AI/ML");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seeded: Idea[] = [
      {
        id: "i1",
        title: "Build a Smart Campus Navigation System using IoT",
        description: "Suggested faculty topic. Map + sensors + live occupancy.",
        category: "IoT",
        tags: ["IoT", "Web Dev"],
        votes: 24,
        comments: 8,
        pinned: true,
        author: "Dr. Kumar (Faculty)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "i2",
        title: "AI-Powered Plagiarism Detector for BCA Projects",
        description: "Detect similarity across submissions with embeddings and heuristics.",
        category: "AI/ML",
        tags: ["AI", "Python"],
        votes: 18,
        comments: 5,
        pinned: false,
        author: "Rahul S.",
        createdAt: new Date().toISOString(),
      },
    ];
    const existing = safeParse<Idea[]>(localStorage.getItem(KEY), []);
    if (existing.length) setItems(existing);
    else {
      setItems(seeded);
      localStorage.setItem(KEY, JSON.stringify(seeded));
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category))).sort()], [items]);

  const filtered = useMemo(() => {
    let base = [...items];
    if (category !== "All") base = base.filter((i) => i.category === category);
    if (q.trim()) {
      const ql = q.toLowerCase();
      base = base.filter((i) => `${i.title} ${i.description} ${i.tags.join(" ")}`.toLowerCase().includes(ql));
    }
    if (filter === "pinned") base = base.filter((i) => i.pinned);
    if (filter === "latest") base.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (filter === "voted") base.sort((a, b) => b.votes - a.votes);
    if (filter === "trending") base.sort((a, b) => (b.votes + b.comments) - (a.votes + a.comments));
    return base;
  }, [items, filter, category, q]);

  const upvote = (id: string) => {
    setItems((p) => p.map((i) => (i.id === id ? { ...i, votes: i.votes + 1 } : i)));
  };

  const post = () => {
    const id = crypto.randomUUID?.() || String(Date.now());
    const idea: Idea = {
      id,
      title: title.trim() || "Untitled",
      description: desc.trim(),
      category: cat,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      votes: 0,
      comments: 0,
      pinned: false,
      author: "You",
      createdAt: new Date().toISOString(),
    };
    setItems((p) => [idea, ...p]);
    setOpen(false);
    setTitle("");
    setDesc("");
    setTags("");
    toast.success("Idea posted!");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Idea Board</div>
          <div className="mt-1 text-sm text-slate-600">Brainstorm, vote, and find teammates.</div>
        </div>
        <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700">Post Idea</Button>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "trending", label: "Trending" },
              { id: "latest", label: "Latest" },
              { id: "voted", label: "Most Voted" },
              { id: "pinned", label: "Pinned" },
            ].map((t) => (
              <Button key={t.id} variant={filter === (t.id as any) ? "default" : "outline"} className={filter === (t.id as any) ? "bg-blue-600 hover:bg-blue-700" : ""} onClick={() => setFilter(t.id as any)}>
                {t.label}
              </Button>
            ))}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="sm:w-72" />
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {filtered.map((i, idx) => (
          <motion.div key={i.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06 }}>
            <Card className={`border-slate-200 p-5 ${i.pinned ? "ring-4 ring-amber-500/10 border-amber-200" : ""}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {i.pinned ? <Badge className="bg-amber-50 text-amber-700 border border-amber-200">Pinned</Badge> : null}
                    <div className="font-semibold text-slate-900">{i.title}</div>
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{i.description}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {i.tags.map((t) => <Badge key={t} variant="secondary" className="bg-slate-100 text-slate-700">{t}</Badge>)}
                  </div>
                  <div className="mt-2 text-xs text-slate-500">
                    by {i.author} · 👍 {i.votes} · 💬 {i.comments} · {i.category}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" onClick={() => upvote(i.id)}>Upvote</Button>
                  <Button variant="outline" onClick={() => toast.message("Comments are UI-first stub.")}>Comment</Button>
                  <Button variant="outline" onClick={() => toast.message("Interest matching needs backend.")}>I'm Interested!</Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Post Idea</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" className="min-h-[120px]" />
            <div className="grid grid-cols-2 gap-2">
              <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={cat} onChange={(e) => setCat(e.target.value)}>
                <option>AI/ML</option>
                <option>IoT</option>
                <option>Web Dev</option>
                <option>Blockchain</option>
              </select>
              <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma separated)" />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={post} className="bg-blue-600 hover:bg-blue-700">Post Idea</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

