"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, FileText, Link2, Video, Folder, Plus, ExternalLink, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ResourceType = "book" | "link" | "doc" | "video" | "template";

type Resource = {
  id: string;
  type: ResourceType;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  createdAt: string;
  views: number;
  downloads: number;
};

const LS_KEY = "ph.faculty.resources.v1";

function iconFor(type: ResourceType) {
  if (type === "book") return BookOpen;
  if (type === "link") return Link2;
  if (type === "doc") return FileText;
  if (type === "video") return Video;
  return Folder;
}

export default function FacultyResourcesClient() {
  const [items, setItems] = useState<Resource[]>([]);
  const [tab, setTab] = useState<ResourceType | "all">("all");
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<ResourceType>("link");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setItems(JSON.parse(raw));
      else {
        setItems([
          {
            id: "r1",
            type: "book",
            title: "Clean Code by Robert C. Martin",
            description: "A must-read for writing maintainable code.",
            tags: ["Programming", "Best Practices"],
            createdAt: new Date().toISOString(),
            views: 89,
            downloads: 45,
          },
          {
            id: "r2",
            type: "link",
            title: "React Official Documentation",
            description: "Complete React reference guide.",
            tags: ["React", "Documentation"],
            url: "https://react.dev",
            createdAt: new Date().toISOString(),
            views: 95,
            downloads: 0,
          },
        ]);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const filtered = useMemo(() => (tab === "all" ? items : items.filter((i) => i.type === tab)), [items, tab]);

  const add = () => {
    const id = crypto.randomUUID?.() || String(Date.now());
    setItems((prev) => [
      {
        id,
        type,
        title: title.trim() || "Untitled",
        description: description.trim(),
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        url: url.trim() || undefined,
        createdAt: new Date().toISOString(),
        views: 0,
        downloads: 0,
      },
      ...prev,
    ]);
    setOpen(false);
    setTitle("");
    setDescription("");
    setUrl("");
    setTags("");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">Resources & Materials</div>
          <div className="mt-1 text-sm text-slate-600">Share reference materials with your students</div>
        </div>
        <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus /> Add
        </Button>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All" },
            { id: "book", label: "📚 Books" },
            { id: "link", label: "🔗 Links" },
            { id: "doc", label: "📄 Docs" },
            { id: "video", label: "🎥 Videos" },
            { id: "template", label: "📁 Templates" },
          ].map((t) => (
            <Button
              key={t.id}
              variant={tab === (t.id as any) ? "default" : "outline"}
              className={tab === (t.id as any) ? "bg-blue-600 hover:bg-blue-700" : ""}
              onClick={() => setTab(t.id as any)}
            >
              {t.label}
            </Button>
          ))}
        </div>
      </Card>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card className="border-slate-200 p-10 text-center text-sm text-slate-600">No resources yet.</Card>
        ) : (
          filtered.map((r) => {
            const Icon = iconFor(r.type);
            return (
              <Card key={r.id} className="border-slate-200 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon className="size-4 text-slate-600" />
                      <div className="truncate text-lg font-semibold text-slate-900">{r.title}</div>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Added {new Date(r.createdAt).toLocaleDateString()} · 👁 {r.views} views · ⬇ {r.downloads} downloads
                    </div>
                    <div className="mt-2 text-sm text-slate-700">{r.description}</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {r.tags.map((t) => (
                        <Badge key={t} variant="secondary" className="bg-slate-100 text-slate-700">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {r.url ? (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700",
                          "hover:bg-slate-50"
                        )}
                        onClick={() => setItems((prev) => prev.map((x) => (x.id === r.id ? { ...x, views: x.views + 1 } : x)))}
                      >
                        Open <ExternalLink className="size-4" />
                      </a>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => setItems((prev) => prev.map((x) => (x.id === r.id ? { ...x, downloads: x.downloads + 1 } : x)))}
                      >
                        Download
                      </Button>
                    )}
                    <Button variant="outline" size="icon" aria-label="Delete" onClick={() => setItems((prev) => prev.filter((x) => x.id !== r.id))}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Resource</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Type</div>
              <div className="flex flex-wrap gap-2">
                {(["book", "link", "doc", "video", "template"] as const).map((t) => (
                  <Button
                    key={t}
                    variant={type === t ? "default" : "outline"}
                    className={type === t ? "bg-blue-600 hover:bg-blue-700" : ""}
                    onClick={() => setType(t)}
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Title</div>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Clean Code by Robert C. Martin" />
              </div>
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Tags (comma separated)</div>
                <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Programming, Best Practices" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Description</div>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A must-read…" className="min-h-[110px]" />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">URL (optional)</div>
              <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
              <div className="text-xs text-slate-500">File uploads are a backend feature; this UI stores links + metadata for now.</div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={add} className="bg-blue-600 hover:bg-blue-700">Add Resource</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

