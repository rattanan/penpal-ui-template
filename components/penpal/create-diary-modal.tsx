"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { X, ImagePlus, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/penpal/avatar"
import { MOODS, USER, type DiaryEntry } from "@/lib/penpal-data"

export function CreateDiaryModal({
  open,
  onClose,
  onPublish,
}: {
  open: boolean
  onClose: () => void
  onPublish: (entry: DiaryEntry) => void
}) {
  const [text, setText] = useState("")
  const [mood, setMood] = useState<string | undefined>()
  const [image, setImage] = useState<string | undefined>()
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function reset() {
    setText("")
    setMood(undefined)
    setImage(undefined)
    setDragging(false)
  }

  function handleFile(file?: File) {
    if (!file) return
    const url = URL.createObjectURL(file)
    setImage(url)
  }

  function publish() {
    if (!text.trim() && !image) return
    onPublish({
      id: `d-${Date.now()}`,
      date: "วันนี้",
      time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
      mood,
      text: text.trim() || "แชร์รูปภาพหนึ่งใบ 📷",
      image,
      reactions: { "❤️": 0, "😊": 0, "🫶": 0, "🌤️": 0 },
      comments: [{ agentId: "a2", text: "ขอบคุณที่แบ่งปันช่วงเวลานี้นะ อ่านแล้วยิ้มตามเลย 🫶" }],
    })
    reset()
    onClose()
  }

  const canPublish = text.trim().length > 0 || !!image

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/30 backdrop-blur-sm sm:items-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-border bg-card shadow-xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
              <h2 className="font-display text-lg font-bold text-foreground">เขียนไดอารี่วันนี้</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิด"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="flex items-center gap-3">
                <Avatar src={USER.avatar} alt={USER.name} size={40} ring />
                <div>
                  <p className="text-sm font-bold text-foreground">{USER.name}</p>
                  <p className="text-xs text-muted-foreground">แชร์ให้เพื่อน ๆ ฟัง</p>
                </div>
              </div>

              <textarea
                autoFocus
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="วันนี้เจออะไรมาบ้าง เล่าให้ฟังหน่อยสิ…"
                className="mt-4 h-36 w-full resize-none rounded-2xl bg-secondary/50 p-4 text-[15px] leading-relaxed text-foreground outline-none ring-primary/30 transition placeholder:text-muted-foreground focus:bg-secondary/70 focus:ring-2"
              />

              {image ? (
                <div className="relative mt-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image || "/placeholder.svg"} alt="ตัวอย่างรูปภาพ" className="max-h-64 w-full rounded-2xl object-cover" />
                  <button
                    type="button"
                    onClick={() => setImage(undefined)}
                    aria-label="ลบรูป"
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/60 text-background backdrop-blur transition hover:bg-foreground/80"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setDragging(false)
                    handleFile(e.dataTransfer.files?.[0])
                  }}
                  className={cn(
                    "mt-3 flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed py-8 transition-colors",
                    dragging ? "border-primary bg-primary/5" : "border-border bg-secondary/30 hover:bg-secondary/50",
                  )}
                >
                  <ImagePlus className="h-7 w-7 text-primary" />
                  <span className="text-sm font-semibold text-foreground">เพิ่มรูปภาพ</span>
                  <span className="text-xs text-muted-foreground">ลากรูปมาวาง หรือกดเพื่อเลือก</span>
                </button>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0] ?? undefined)}
              />

              <p className="mt-5 text-sm font-semibold text-foreground">วันนี้รู้สึกยังไง?</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(mood === m.id ? undefined : m.id)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all active:scale-95",
                      mood === m.id
                        ? "border-primary/40 bg-primary/10 font-semibold text-primary"
                        : "border-border bg-background text-foreground/80 hover:bg-secondary",
                    )}
                  >
                    <span className="text-base">{m.emoji}</span>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-border/70 px-5 py-4">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                เพื่อน ๆ จะแวะมาทักทายหลังโพสต์
              </span>
              <button
                type="button"
                onClick={publish}
                disabled={!canPublish}
                className="ml-auto rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                โพสต์เลย
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
