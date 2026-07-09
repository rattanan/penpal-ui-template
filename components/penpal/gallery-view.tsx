"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { GALLERY, moodById, type GalleryPhoto } from "@/lib/penpal-data"

const MONTHS = ["ทั้งหมด", "มกราคม", "กุมภาพันธ์", "มีนาคม"]

export function GalleryView() {
  const [filter, setFilter] = useState("ทั้งหมด")
  const [active, setActive] = useState<GalleryPhoto | null>(null)

  const photos = useMemo(
    () => (filter === "ทั้งหมด" ? GALLERY : GALLERY.filter((p) => p.month === filter)),
    [filter],
  )

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">แกลเลอรีความทรงจำ</h1>
        <p className="mt-1 text-sm text-muted-foreground">ภาพเล็ก ๆ ที่เธอเก็บไว้ในแต่ละวัน</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {MONTHS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setFilter(m)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
              filter === m
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:bg-secondary",
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, i) => {
          const mood = moodById(photo.mood)
          return (
            <motion.button
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.04 * i, duration: 0.3 }}
              type="button"
              onClick={() => setActive(photo)}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-border/70 bg-secondary"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src || "/placeholder.svg"}
                alt={photo.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-2 top-2 rounded-full bg-background/80 px-2 py-0.5 text-xs backdrop-blur">
                {mood?.emoji}
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/60 to-transparent p-2 text-left text-xs font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100">
                {photo.caption}
              </span>
            </motion.button>
          )
        })}
      </div>

      <PhotoModal photo={active} onClose={() => setActive(null)} />
    </div>
  )
}

function PhotoModal({ photo, onClose }: { photo: GalleryPhoto | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-xl"
          >
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src || "/placeholder.svg"} alt={photo.caption} className="max-h-[55vh] w-full object-cover" />
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิด"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/50 text-background backdrop-blur transition hover:bg-foreground/70"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5">
              <p className="font-display text-lg font-bold text-foreground">{photo.caption}</p>
              <p className="text-xs text-muted-foreground">{photo.month}</p>
              <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-accent/40 p-3.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground" />
                <p className="text-sm leading-relaxed text-accent-foreground">{photo.note}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
