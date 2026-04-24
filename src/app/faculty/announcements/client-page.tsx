"use client";

import { useEffect, useMemo, useState } from "react";
import { Megaphone, Pin, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type Announcement = {
  id: string;
  title: string;
  message: string;
  priority: string;
  authorName: string;
  createdAt: string;
};

export default function FacultyAnnouncementsClient() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Announcement[]>([]);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"pinned" | "urgent" | "normal">("normal");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/announcements", { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setItems((json || []).map((a: any) => ({ ...a, createdAt: new Date(a.createdAt).toISOString() })));
      } catch {
        if (!mounted) return;
        setItems([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const pinned = useMemo(() => items.filter((a) => (a.priority || "").toLowerCase() === "pinned"), [items]);
  const rest = useMemo(() => items.filter((a) => (a.priority || "").toLowerCase() !== "pinned"), [items]);

  const create = async () => {
    toast.message("Posting announcements needs a POST API; this build is read-only for announcements.");
    setOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">Announcements</div>
          <div className="mt-1 text-sm text-slate-600">Keep your students informed and motivated</div>
        </div>
        <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus /> New Post
        </Button>
      </div>

      {loading ? (
        <Card className="border-slate-200 p-10 text-center text-sm text-slate-600">Loading…</Card>
      ) : (
        <div className="space-y-4">
          {pinned.length > 0 ? (
            <Card className="border-slate-200 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Pin className="size-4 text-blue-600" /> Pinned
              </div>
              <div className="mt-4 space-y-3">
                {pinned.map((a) => (
                  <Card key={a.id} className="border-slate-200 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Pin className="size-4 text-blue-600" />
                          <div className="truncate text-lg font-semibold text-slate-900">{a.title}</div>
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          Posted {new Date(a.createdAt).toLocaleDateString()} · {a.authorName || "Admin"}
                        </div>
                      </div>
                      <Button variant="outline" size="icon" aria-label="Delete (not wired)" onClick={() => toast.message("Delete needs an API.")}>
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                    <div className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{a.message}</div>
                  </Card>
                ))}
              </div>
            </Card>
          ) : null}

          <Card className="border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Megaphone className="size-4 text-slate-600" /> Recent Announcements
              </div>
              <Badge variant="outline" className="border-slate-200 text-slate-600">{rest.length}</Badge>
            </div>

            <div className="mt-4 space-y-3">
              {rest.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                  No announcements yet.
                </div>
              ) : (
                rest.map((a) => (
                  <Card key={a.id} className="border-slate-200 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-base font-semibold text-slate-900">{a.title}</div>
                        <div className="mt-1 text-xs text-slate-500">
                          Posted {new Date(a.createdAt).toLocaleDateString()} · {a.authorName || "Admin"}
                        </div>
                      </div>
                      <Badge
                        className={
                          (a.priority || "").toLowerCase() === "urgent"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-slate-50 text-slate-700 border border-slate-200"
                        }
                      >
                        {a.priority || "normal"}
                      </Badge>
                    </div>
                    <div className="mt-3 line-clamp-2 whitespace-pre-wrap text-sm text-slate-700">{a.message}</div>
                  </Card>
                ))
              )}
            </div>
          </Card>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>New Announcement</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Title</div>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Final Project Submission Deadline" />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Priority</div>
              <div className="flex flex-wrap gap-2">
                {(["pinned", "urgent", "normal"] as const).map((p) => (
                  <Button
                    key={p}
                    variant={priority === p ? "default" : "outline"}
                    className={priority === p ? "bg-blue-600 hover:bg-blue-700" : ""}
                    onClick={() => setPriority(p)}
                  >
                    {p}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Content (Markdown supported later)</div>
              <Textarea value={message} onChange={(e) => setMessage(e.target.value)} className="min-h-[160px]" placeholder="Dear students, …" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={create} className="bg-blue-600 hover:bg-blue-700">Publish Now</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

