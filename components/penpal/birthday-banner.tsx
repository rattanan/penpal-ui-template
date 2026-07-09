"use client"

import { motion } from "motion/react"
import { Cake, X } from "lucide-react"
import { useState } from "react"
import { USER } from "@/lib/penpal-data"

export function BirthdayBanner() {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary/10 p-5"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="ปิด"
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-primary/70 transition-colors hover:bg-primary/10 hover:text-primary"
      >
        <X className="h-4 w-4" />
      </button>
      <div className="flex items-start gap-3">
        <span className="animate-float-soft flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Cake className="h-6 w-6" />
        </span>
        <div className="pr-6">
          <p className="font-display text-lg font-bold text-foreground text-balance">
            สุขสันต์วันเกิดนะ {USER.name}! 🎉
          </p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/80">
            วันนี้เป็นวันพิเศษของเธอเลย ขอให้ปีนี้เต็มไปด้วยวันดี ๆ รอยยิ้ม และความอบอุ่นนะ พวกเราดีใจที่ได้อยู่ตรงนี้กับเธอ 🫶
          </p>
        </div>
      </div>
    </motion.div>
  )
}
