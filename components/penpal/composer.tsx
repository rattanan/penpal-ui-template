"use client"

import { ImagePlus, Smile, PenLine } from "lucide-react"
import { Avatar } from "@/components/penpal/avatar"
import { USER } from "@/lib/penpal-data"

export function Composer({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-card p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar src={USER.avatar} alt={USER.name} size={44} ring />
        <button
          type="button"
          onClick={onOpen}
          className="flex-1 rounded-full bg-secondary/70 px-5 py-3 text-left text-sm text-muted-foreground transition-colors hover:bg-secondary"
        >
          วันนี้เป็นยังไงบ้าง?
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-border/60 pt-3">
        <ComposerButton icon={ImagePlus} label="เพิ่มรูป" onClick={onOpen} tint="text-primary" />
        <ComposerButton icon={Smile} label="อารมณ์" onClick={onOpen} tint="text-chart-3" />
        <ComposerButton icon={PenLine} label="เขียนเลย" onClick={onOpen} tint="text-accent-foreground" />
      </div>
    </div>
  )
}

function ComposerButton({
  icon: Icon,
  label,
  onClick,
  tint,
}: {
  icon: typeof ImagePlus
  label: string
  onClick: () => void
  tint: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-secondary"
    >
      <Icon className={`h-[18px] w-[18px] ${tint}`} />
      {label}
    </button>
  )
}
