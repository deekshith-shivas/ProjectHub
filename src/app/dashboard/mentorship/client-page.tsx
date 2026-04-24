"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type Mentor = {
  id: string;
  name: string;
  role: string;
  org: string;
  rating: number;
  mentees: number;
  specialties: string[];
  nextSession?: string;
  type: "faculty" | "alumni" | "industry";
};

export default function MentorshipClient() {
  const [filter, setFilter] = useState<"all" | "faculty" | "alumni" | "industry">("all");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Mentor | null>(null);
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  const mentors: Mentor[] = useMemo(
    () => [
      {
        id: "m1",
        name: "Dr. Priya Mehta",
        role: "Professor",
        org: "Computer Science",
        rating: 4.8,
        mentees: 12,
        specialties: ["AI", "ML", "Computer Vision"],
        nextSession: "Jan 20, 3:00 PM",
        type: "faculty",
      },
      {
        id: "m2",
        name: "Vikram Singh",
        role: "Alumni",
        org: "Software Engineer at Google",
        rating: 4.9,
        mentees: 8,
        specialties: ["Full-Stack", "Systems"],
        nextSession: "Jan 22, 5:00 PM",
        type: "industry",
      },
    ],
    []
  );

  const myMentors = mentors.slice(0, 1);
  const available = mentors.filter((m) => (filter === "all" ? true : m.type === filter));

  const request = () => {
    toast.success("Request sent (UI-first).");
    setOpen(false);
    setTopic("");
    setMessage("");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Mentorship Hub</div>
          <div className="mt-1 text-sm text-slate-600">Connect with mentors for project and career guidance.</div>
        </div>
        <Button variant="outline" onClick={() => toast.message("Find mentor search needs backend; UI-first for now.")}>
          Find Mentor
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 p-5">
          <div className="text-sm font-semibold text-slate-900">My Mentors</div>
          <div className="mt-4 space-y-3">
            {myMentors.map((m) => (
              <Card key={m.id} className="border-slate-200 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900">{m.name}</div>
                    <div className="mt-1 text-sm text-slate-600">{m.role} · {m.org}</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.specialties.map((s) => (
                        <Badge key={s} variant="secondary" className="bg-slate-100 text-slate-700">{s}</Badge>
                      ))}
                    </div>
                    <div className="mt-2 text-xs text-slate-500">Next: {m.nextSession || "—"}</div>
                  </div>
                  <Badge className="bg-amber-50 text-amber-700 border border-amber-200">⭐ {m.rating}</Badge>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => toast.message("Messaging not wired yet.")}>Message</Button>
                  <Button variant="outline" onClick={() => toast.message("Scheduling not wired yet.")}>Schedule</Button>
                  <Button variant="outline" onClick={() => toast.message("Profile dialog not wired yet.")}>View Profile</Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Available Mentors</div>
            <div className="flex gap-2">
              {(["all", "faculty", "alumni", "industry"] as const).map((t) => (
                <Button key={t} size="sm" variant={filter === t ? "default" : "outline"} className={filter === t ? "bg-blue-600 hover:bg-blue-700" : ""} onClick={() => setFilter(t)}>
                  {t}
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {available.map((m) => (
              <Card key={m.id} className="border-slate-200 p-4">
                <div className="font-semibold text-slate-900">{m.name}</div>
                <div className="mt-1 text-xs text-slate-600">{m.role}</div>
                <div className="mt-2 text-xs text-slate-500">⭐ {m.rating} · {m.mentees} mentees</div>
                <div className="mt-3">
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      setSelected(m);
                      setOpen(true);
                    }}
                  >
                    Request
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Upcoming Sessions</div>
        <div className="mt-4 space-y-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            Jan 20, 3:00 PM — Dr. Priya Mehta — AI Project
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            Jan 22, 5:00 PM — Vikram Singh — Career Guidance
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => toast.message("Join link not wired.")}>Join Session</Button>
            <Button variant="outline" onClick={() => toast.message("Reschedule not wired.")}>Reschedule</Button>
            <Button variant="outline" onClick={() => toast.message("Cancel not wired.")}>Cancel</Button>
          </div>
        </div>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Request Session</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="text-sm text-slate-600">Mentor: <span className="font-semibold text-slate-900">{selected?.name}</span></div>
            <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic (AI project, career guidance…)" />
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message…" className="min-h-[120px]" />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={request} className="bg-blue-600 hover:bg-blue-700">Send Request</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

