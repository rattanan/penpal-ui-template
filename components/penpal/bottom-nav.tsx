"use client"

import { Home, Images, Clock, User, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { View } from "@/components/penpal/penpal-app"

const ITEMS: { id: View; label: string; icon: typeof Home }[] = [
  { id: "home", label: "หน้าหลัก", icon: Home },
  { id: "gallery", label: "แกลเลอรี", icon: Images },
  { id: "memories", label: "ความทรงจำ", icon: Clock },
  { id: "profile", label: "โปรไฟล์", icon: User },
]

export function BottomNav({
  active,
  onSelect,
  onCompose,
}: {
  active: View
  onSelect: (v: View) => void
  onCompose: () => void
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/70 bg-background/90 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-1.5">
        {ITEMS.slice(0, 2).map((item) => (
          <NavButton key={item.id} item={item} active={active === item.id} onSelect={onSelect} />
        ))}

        <button
          type="button"
          onClick={onCompose}
          aria-label="เขียนไดอารี่"
          className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
        >
          <Plus className="h-7 w-7" />
        </button>

        {ITEMS.slice(2).map((item) => (
          <NavButton key={item.id} item={item} active={active === item.id} onSelect={onSelect} />
        ))}
      </div>
    </nav>
  )
}

function NavButton({
  item,
  active,
  onSelect,
}: {
  item: { id: View; label: string; icon: typeof Home }
  active: boolean
  onSelect: (v: View) => void
}) {
  const Icon = item.icon
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className={cn(
        "flex w-16 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Icon className={cn("h-5 w-5", active && "fill-primary/15")} />
      {item.label}
    </button>
  )
}
