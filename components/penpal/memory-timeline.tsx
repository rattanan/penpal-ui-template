"use client"

import { motion } from "motion/react"
import { Heart, Lightbulb, Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { MEMORIES, type MemoryItem } from "@/lib/penpal-data"

const TONE = {
  warm: { icon: Heart, wrap: "bg-primary/10 text-primary" },
  insight: { icon: Lightbulb, wrap: "bg-accent/60 text-accent-foreground" },
  highlight: { icon: Star, wrap: "bg-chart-3/20 text-foreground" },
} as const

export function MemoryTimeline() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">เส้นทางความทรงจำ</h1>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">
          เรื่องราวเล็ก ๆ ที่เพื่อน ๆ สังเกตเห็นและอยากเก็บไว้ให้เธอ
        </p>
      </div>

      <div className="relative pl-6">
        <span className="absolute left-[7px] top-2 bottom-2 w-0.5 rounded-full bg-border" aria-hidden />
        <div className="space-y-4">
          {MEMORIES.map((item, i) => (
            <TimelineCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

function TimelineCard({ item, index }: { item: MemoryItem; index: number }) {
  const tone = TONE[item.tone]
  const Icon = tone.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.4 }}
      className="relative"
    >
      <span className="absolute -left-[22px] top-4 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary" aria-hidden />
      <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm">
        <div className="flex items-start gap-3 p-4">
          <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl", tone.wrap)}>
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground">{item.date}</p>
            <p className="mt-0.5 font-display text-[15px] font-bold text-foreground text-pretty">{item.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/80">{item.detail}</p>
          </div>
        </div>
        {item.image && (
          <div className="px-4 pb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image || "/placeholder.svg"}
              alt="ภาพความทรงจำ"
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </div>
        )}
      </div>
    </motion.div>
  )
}
