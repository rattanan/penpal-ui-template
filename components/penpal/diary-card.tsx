"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { MessageCircle } from "lucide-react"
import { Avatar } from "@/components/penpal/avatar"
import { AgentComment } from "@/components/penpal/agent-comment"
import { TypingIndicator } from "@/components/penpal/typing-indicator"
import { cn } from "@/lib/utils"
import { USER, moodById, type DiaryEntry, type Reactions } from "@/lib/penpal-data"

const REACTION_KEYS: (keyof Reactions)[] = ["❤️", "😊", "🫶", "🌤️"]

export function DiaryCard({ entry, index = 0 }: { entry: DiaryEntry; index?: number }) {
  const mood = moodById(entry.mood)
  const [reactions, setReactions] = useState<Reactions>(entry.reactions)
  const [picked, setPicked] = useState<keyof Reactions | null>(null)
  const [showComments, setShowComments] = useState(false)

  // Simulate the agents "thinking" then replying on fresh entries.
  const [thinking, setThinking] = useState(entry.date === "วันนี้" && entry.comments.length > 0)
  useEffect(() => {
    if (!thinking) return
    const t = setTimeout(() => {
      setThinking(false)
      setShowComments(true)
    }, 1800)
    return () => clearTimeout(t)
  }, [thinking])

  useEffect(() => {
    if (!thinking) setShowComments(true)
  }, [thinking])

  function react(key: keyof Reactions) {
    setReactions((prev) => {
      const next = { ...prev }
      if (picked === key) {
        next[key] = Math.max(0, next[key] - 1)
        setPicked(null)
      } else {
        if (picked) next[picked] = Math.max(0, next[picked] - 1)
        next[key] = next[key] + 1
        setPicked(key)
      }
      return next
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.06 * index, duration: 0.4, ease: "easeOut" }}
      className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm"
    >
      <div className="flex items-center gap-3 px-5 pt-5">
        <Avatar src={USER.avatar} alt={USER.name} size={44} ring />
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] font-bold text-foreground">{USER.name}</p>
          <p className="text-xs text-muted-foreground">
            {entry.date} · {entry.time}
          </p>
        </div>
        {mood && (
          <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">
            <span className="text-sm">{mood.emoji}</span>
            {mood.label}
          </span>
        )}
      </div>

      <p className="whitespace-pre-line px-5 py-4 text-[15px] leading-relaxed text-foreground/90">{entry.text}</p>

      {entry.image && (
        <div className="px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={entry.image || "/placeholder.svg"}
            alt="รูปภาพประกอบไดอารี่"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      )}

      <div className="flex items-center gap-1.5 px-5 py-4">
        {REACTION_KEYS.map((key) => {
          const active = picked === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => react(key)}
              className={cn(
                "flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm transition-all active:scale-90",
                active
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground hover:bg-secondary",
              )}
            >
              <motion.span
                key={String(active)}
                initial={active ? { scale: 0.6 } : false}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                {key}
              </motion.span>
              <span className="text-xs font-semibold tabular-nums">{reactions[key]}</span>
            </button>
          )
        })}
        <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
          <MessageCircle className="h-4 w-4" />
          {entry.comments.length}
        </span>
      </div>

      {entry.comments.length > 0 && (
        <div className="space-y-3 border-t border-border/60 bg-secondary/20 px-5 py-4">
          {thinking && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <TypingIndicator />
              <span>เพื่อน ๆ กำลังอ่านอยู่…</span>
            </div>
          )}
          {showComments &&
            entry.comments.map((c, i) => <AgentComment key={i} comment={c} index={i} />)}
        </div>
      )}
    </motion.article>
  )
}
