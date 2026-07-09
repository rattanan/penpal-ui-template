"use client"

import { Bell, Sparkles } from "lucide-react"
import { Avatar } from "@/components/penpal/avatar"
import { USER } from "@/lib/penpal-data"

export function TopBar({ onProfile }: { onProfile: () => void }) {
  const hour = 9
  const greeting = hour < 12 ? "อรุณสวัสดิ์" : hour < 18 ? "สวัสดีตอนบ่าย" : "สวัสดีตอนค่ำ"

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg font-bold text-foreground">Penpal</p>
            <p className="text-xs text-muted-foreground">
              {greeting}, {USER.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="การแจ้งเตือน"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
          </button>
          <button
            type="button"
            onClick={onProfile}
            aria-label="โปรไฟล์ของฉัน"
            className="rounded-full transition-transform hover:scale-105 active:scale-95"
          >
            <Avatar src={USER.avatar} alt={USER.name} size={36} ring />
          </button>
        </div>
      </div>
    </header>
  )
}
