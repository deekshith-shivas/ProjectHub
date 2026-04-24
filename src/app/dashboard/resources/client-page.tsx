"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { loadResources, saveResources, type StudentResource, type StudentResourceType } from "@/lib/local-store/resources";
import { Code, FileText, Image, Link2, Upload } from "lucide-react";

function iconFor(t: StudentResourceType) {
  if (t === "code") return Code;
  if (t === "pdf" || t === "document") return FileText;
  if (t === "image") return Image;
  return Link2;
}

export default function ResourcesClient() {
  const [tab, setTab] = useState<StudentResourceType | "all">("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"recent" | "name">("recent");
  const [items, setItems] = useState<StudentResource[]>([]);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<StudentResourceType>("link");
  const [category, setCategory] = useState("General");
  const [url, setUrl] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    setItems(loadResources());
  }, []);
  useEffect(() => {
    saveResources(items);
  }, [items]);

  const filtered = useMemo(() => {
    const base = tab === "all" ? items : items.filter((i) => i.type === tab);
    const ql = q.trim().toLowerCase();
    const qf = ql ? base.filter((i) => `${i.title} ${i.category}`.toLowerCase().includes(ql)) : base;
    const sorted = [...qf].sort((a, b) => {
      if (sort === "name") return a.title.localeCompare(b.title);
      return b.createdAt.localeCompare(a.createdAt);
    });
    return sorted;
  }, [items, tab, q, sort]);

  const usedMb = useMemo(() => {
    // demo: pretend sizes add up; not real
    return Math.min(10, Math.max(0, filtered.length * 0.3 + 6.3));
  }, [filtered.length]);

  const add = () => {
    const id = crypto.randomUUID?.() || String(Date.now());
    setItems((p) => [
      {
        id,
        type,
        title: title.trim() || "Untitled",
        category: category.trim() || "General",
        sizeLabel: type === "link" ? "—" : "1KB",
        createdAt: new Date().toISOString().slice(0, 10),
        url: url.trim() || undefined,
        content: content.trim() || undefined,
      },
      ...p,
    ]);
    setOpen(false);
    setTitle("");
    setUrl("");
    setContent("");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Resource Library</div>
          <div className="mt-1 text-sm text-slate-600">Upload, organize, and share learning materials.</div>
        </div>
        <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700">
          <Upload /> Upload File
        </Button>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All" },
            { id: "document", label: "Documents" },
            { id: "code", label: "Code" },
            { id: "pdf", label: "PDFs" },
            { id: "link", label: "Links" },
            { id: "image", label: "Images" },
          ].map((t) => (
            <Button
              key={t.id}
              variant={tab === (t.id as any) ? "default" : "outline"}
              className={tab === (t.id as any) ? "bg-blue-600 hover:bg-blue-700" : ""}
              onClick={() => setTab(t.id as any)}
            >
              {t.label} {t.id === "all" ? `(${items.length})` : ""}
            </Button>
          ))}
        </div>
      </Card>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search resources…" className="sm:w-[360px]" />
          <div className="flex items-center gap-2">
            <div className="text-sm font-semibold text-slate-600">Sort:</div>
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={sort} onChange={(e) => setSort(e.target.value as any)}>
              <option value="recent">Recent</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((r, idx) => {
          const Icon = iconFor(r.type);
          return (
            <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}>
              <Card className="border-slate-200 p-5 hover:shadow-lg hover:-translate-y-0.5 transition">
                <div className="flex items-start justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Icon className="size-5" />
                  </div>
                  <Button variant="outline" size="icon" aria-label="Delete" onClick={() => setItems((p) => p.filter((x) => x.id !== r.id))}>
                    ✕
                  </Button>
                </div>
                <div className="mt-4 font-semibold text-slate-900 line-clamp-2">{r.title}</div>
                <div className="mt-1 text-xs text-slate-500">{r.sizeLabel} · {r.createdAt}</div>
                <div className="mt-2">
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">{r.category}</Badge>
                </div>
                <div className="mt-4 flex gap-2">
                  {r.type === "code" ? (
                    <Button variant="outline" className="w-full" onClick={() => navigator.clipboard.writeText(r.content || "")}>
                      Copy
                    </Button>
                  ) : r.url ? (
                    <a className="w-full" href={r.url} target="_blank" rel="noreferrer">
                      <Button variant="outline" className="w-full">Open</Button>
                    </a>
                  ) : (
                    <Button variant="outline" className="w-full">Download</Button>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="text-sm text-slate-600">
        Storage: <span className="font-semibold">{Math.round((usedMb / 10) * 100)}%</span> used ({usedMb.toFixed(1)} MB / 10 MB)
      </div>
      <Progress value={Math.round((usedMb / 10) * 100)} className="h-2" />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Upload Resource (UI-first)</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
              <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
            </div>
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={type} onChange={(e) => setType(e.target.value as any)}>
              <option value="document">Document</option>
              <option value="pdf">PDF</option>
              <option value="code">Code</option>
              <option value="link">Link</option>
              <option value="image">Image</option>
            </select>
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL (for links)" />
            <textarea
              className="min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste code/content (for code snippets)"
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={add} className="bg-blue-600 hover:bg-blue-700">Add</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

