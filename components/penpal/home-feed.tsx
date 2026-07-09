"use client"

import { Composer } from "@/components/penpal/composer"
import { DiaryCard } from "@/components/penpal/diary-card"
import { BirthdayBanner } from "@/components/penpal/birthday-banner"
import type { DiaryEntry } from "@/lib/penpal-data"

export function HomeFeed({
  entries,
  onCompose,
  showBirthday,
}: {
  entries: DiaryEntry[]
  onCompose: () => void
  showBirthday: boolean
}) {
  return (
    <div className="space-y-4">
      {showBirthday && <BirthdayBanner />}
      <Composer onOpen={onCompose} />
      {entries.map((entry, i) => (
        <DiaryCard key={entry.id} entry={entry} index={i} />
      ))}
      <p className="py-6 text-center text-sm text-muted-foreground text-pretty">
        อ่านมาถึงตรงนี้แล้ว เขียนเล่าเรื่องวันนี้ให้เพื่อน ๆ ฟังอีกหน่อยไหม?
      </p>
    </div>
  )
}
