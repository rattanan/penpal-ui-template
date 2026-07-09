"use client"

import { Home, Images, Clock, User, PenLine, Flame } from "lucide-react"
import { cn } from "@/lib/utils"
import { USER } from "@/lib/penpal-data"
import type { View } from "@/components/penpal/penpal-app"

const ITEMS: { id: View; label: string; icon: typeof Home }[] = [
  { id: "home", label: "หน้าหลัก", icon: Home },
  { id: "gallery", label: "แกลเลอรี", icon: Images },
  { id: "memories", label: "ความทรงจำ", icon: Clock },
  { id: "profile", label: "โปรไฟล์", icon: User },
]

export function SideNav({
  active,
  onSelect,
  onCompose,
}: {
  active: View
  onSelect: (v: View) => void
  onCompose: () => void
}) {
  return (
    <aside className="sticky top-[73px] hidden h-[calc(100vh-73px)] w-60 shrink-0 flex-col gap-2 py-6 md:flex">
      <nav className="flex flex-col gap-1">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={onCompose}
        className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] active:scale-95"
      >
        <PenLine className="h-4 w-4" />
        เขียนไดอารี่
      </button>

      <div className="mt-auto rounded-2xl bg-accent/50 p-4">
        <div className="flex items-center gap-2 text-accent-foreground">
          <Flame className="h-4 w-4" />
          <span className="text-sm font-bold">{USER.streak} วันติดต่อกัน</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-accent-foreground/80">
          เขียนต่อเนื่องมาตั้ง {USER.streak} วันแล้ว เก่งมากเลยนะ ทำต่อไปเรื่อย ๆ นะ
        </p>
      </div>
    </aside>
  )
}
