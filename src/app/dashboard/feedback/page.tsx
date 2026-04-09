"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MessageSquare,
  Send,
  Loader2,
  MessageSquareText,
  CheckCircle2,
  Clock,
  User,
} from "lucide-react";

/* ─── Types ─── */
interface FeedbackItem {
  id: string;
  projectId: string;
  projectTitle: string;
  facultyName: string;
  content: string;
  rating: number | null;
  replied: boolean;
  replies: { id: string; content: string; createdAt: string }[];
  createdAt: string;
}

/* ─── Star Rating Display ─── */
function StarRating({ rating }: { rating: number | null }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            rating && star <= rating
              ? "text-amber-400 fill-amber-400"
              : "text-white/15"
          }`}
        />
      ))}
    </div>
  );
}

/* ─── Loading Skeleton ─── */
function FeedbackSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 animate-pulse space-y-4">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-white/[0.06]" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 rounded bg-white/[0.06]" />
          <div className="h-3 w-48 rounded bg-white/[0.04]" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-white/[0.04]" />
        <div className="h-3 w-3/4 rounded bg-white/[0.04]" />
      </div>
      <div className="h-20 w-full rounded-lg bg-white/[0.03]" />
    </div>
  );
}

/* ─── Main Page ─── */
export default function FeedbackPage() {
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
  const [sendingReply, setSendingReply] = useState<string | null>(null);

  const fetchFeedback = useCallback(async () => {
    try {
      const res = await fetch("/api/feedback");
      if (res.ok) {
        const data = await res.json();
        setFeedback(data);
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const handleReply = useCallback(
    async (feedbackId: string, projectId: string) => {
      const text = replyTexts[feedbackId]?.trim();
      if (!text) return;

      setSendingReply(feedbackId);
      try {
        const res = await fetch("/api/comments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId,
            content: text,
            parentId: feedbackId,
          }),
        });
        if (res.ok) {
          setReplyTexts((prev) => ({ ...prev, [feedbackId]: "" }));
          // Update local state
          setFeedback((prev) =>
            prev.map((f) =>
              f.id === feedbackId
                ? {
                    ...f,
                    replied: true,
                    replies: [
                      ...f.replies,
                      {
                        id: `reply-${Date.now()}`,
                        content: text,
                        createdAt: new Date().toISOString(),
                      },
                    ],
                  }
                : f
            )
          );
        }
      } catch {
        // Silently fail
      } finally {
        setSendingReply(null);
      }
    },
    [replyTexts]
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Faculty Feedback</h1>
        <p className="text-sm text-white/40 mt-1">
          Review and respond to feedback from your faculty guides
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-3 gap-4"
      >
        <div className="glass-card rounded-2xl p-4">
          <p className="text-xs text-white/30 mb-1">Total Feedback</p>
          <p className="text-xl font-bold text-white">{feedback.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-4">
          <p className="text-xs text-white/30 mb-1">Replied</p>
          <p className="text-xl font-bold text-emerald-400">
            {feedback.filter((f) => f.replied).length}
          </p>
        </div>
        <div className="glass-card rounded-2xl p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-white/30 mb-1">Pending Reply</p>
          <p className="text-xl font-bold text-amber-400">
            {feedback.filter((f) => !f.replied).length}
          </p>
        </div>
      </motion.div>

      {/* Feedback List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <FeedbackSkeleton key={i} />
          ))}
        </div>
      ) : feedback.length > 0 ? (
        <div className="space-y-4">
          {feedback.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card rounded-2xl p-6"
            >
              {/* Faculty Info */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500/40 to-cyan-500/40 border border-white/[0.1] flex items-center justify-center text-sm font-bold text-white/80 shrink-0">
                  {item.facultyName
                    .split(" ")
                    .filter((n) => n.length > 0 && !n.includes("."))
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-sm font-semibold text-white/90">
                      {item.facultyName}
                    </h3>
                    <span className="text-[10px] text-white/25">
                      {new Date(item.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md ${
                        item.replied
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {item.replied ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          Replied
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3" />
                          Pending Reply
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-white/30 mt-0.5 flex items-center gap-1">
                    <MessageSquareText className="w-3 h-3" />
                    {item.projectTitle}
                  </p>
                  {item.rating && (
                    <div className="mt-1">
                      <StarRating rating={item.rating} />
                    </div>
                  )}
                </div>
              </div>

              {/* Feedback Content */}
              <div className="px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06] mb-4">
                <p className="text-sm text-white/60 leading-relaxed whitespace-pre-wrap">
                  {item.content}
                </p>
              </div>

              {/* Existing Replies */}
              {item.replies.length > 0 && (
                <div className="space-y-2 mb-4">
                  {item.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="flex items-start gap-3 px-4 py-3 rounded-xl bg-violet-500/[0.04] border border-violet-500/10"
                    >
                      <User className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-white/50 leading-relaxed">
                          {reply.content}
                        </p>
                        <p className="text-[10px] text-white/20 mt-1">
                          {new Date(reply.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Input */}
              {!item.replied && (
                <div className="flex items-start gap-3">
                  <textarea
                    value={replyTexts[item.id] || ""}
                    onChange={(e) =>
                      setReplyTexts((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    placeholder="Write your reply..."
                    rows={2}
                    className="flex-1 px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.03] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 resize-none"
                  />
                  <button
                    onClick={() => handleReply(item.id, item.projectId)}
                    disabled={
                      sendingReply === item.id ||
                      !replyTexts[item.id]?.trim()
                    }
                    className="mt-1 flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 border border-violet-500/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                  >
                    {sendingReply === item.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center"
        >
          <div className="relative mb-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <MessageSquare className="w-9 h-9 text-white/[0.15]" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 -z-10 w-20 h-20 rounded-2xl bg-violet-500/[0.05] blur-xl" />
          </div>
          <h3 className="text-lg font-semibold text-white/70 mb-2">
            No feedback yet
          </h3>
          <p className="text-sm text-white/30 max-w-sm leading-relaxed">
            When faculty reviews your projects, their feedback will appear here.
          </p>
        </motion.div>
      )}
    </div>
  );
}
