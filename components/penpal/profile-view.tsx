"use client"

import { useState } from "react"
import { Cake, Flame, Images, BookHeart, Lock, ChevronRight, Palette } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/penpal/avatar"
import { USER, DIARY_ENTRIES, GALLERY, MEMORIES } from "@/lib/penpal-data"

const TONES = [
  { id: "peach", label: "พีชอบอุ่น", swatch: "bg-primary" },
  { id: "sage", label: "เขียวสงบ", swatch: "bg-accent-foreground" },
  { id: "honey", label: "น้ำผึ้ง", swatch: "bg-chart-3" },
]

export function ProfileView() {
  const [name, setName] = useState(USER.name)
  const [birthday, setBirthday] = useState(USER.birthday)
  const [tone, setTone] = useState("peach")

  const stats = [
    { icon: BookHeart, label: "ไดอารี่", value: DIARY_ENTRIES.length },
    { icon: Images, label: "รูปภาพ", value: GALLERY.length },
    { icon: Flame, label: "วันต่อเนื่อง", value: USER.streak },
    { icon: Palette, label: "ความทรงจำ", value: MEMORIES.length },
  ]

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm">
        <div className="h-24 bg-primary/15" />
        <div className="px-5 pb-5">
          <div className="-mt-10 flex items-end gap-3">
            <Avatar src={USER.avatar} alt={USER.name} size={80} className="border-4 border-card" />
            <div className="pb-1">
              <p className="font-display text-xl font-bold text-foreground">{name}</p>
              <p className="text-sm text-muted-foreground">{USER.handle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="rounded-2xl border border-border/70 bg-card p-3 text-center">
              <Icon className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1.5 font-display text-lg font-bold text-foreground tabular-nums">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </div>
          )
        })}
      </div>

      <section className="rounded-3xl border border-border/70 bg-card p-5 shadow-sm">
        <h2 className="font-display text-base font-bold text-foreground">ข้อมูลของฉัน</h2>
        <div className="mt-4 space-y-4">
          <Field label="ชื่อที่อยากให้เรียก">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none ring-primary/30 focus:ring-2"
            />
          </Field>
          <Field label="วันเกิด" hint={<Cake className="h-4 w-4 text-primary" />}>
            <input
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              className="w-full rounded-xl bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none ring-primary/30 focus:ring-2"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-3xl border border-border/70 bg-card p-5 shadow-sm">
        <h2 className="font-display text-base font-bold text-foreground">โทนของแอป</h2>
        <p className="mt-1 text-sm text-muted-foreground">เลือกอารมณ์สีที่ทำให้เธอสบายใจ</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TONES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTone(t.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                tone === t.id ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-foreground/80 hover:bg-secondary",
              )}
            >
              <span className={cn("h-4 w-4 rounded-full", t.swatch)} />
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-border/70 bg-card p-5 shadow-sm">
        <h2 className="font-display text-base font-bold text-foreground">ความเป็นส่วนตัว</h2>
        <div className="mt-3 flex items-start gap-3 rounded-2xl bg-accent/40 p-4">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" />
          <p className="text-sm leading-relaxed text-accent-foreground">
            ไดอารี่ทั้งหมดเป็นพื้นที่ส่วนตัวของเธอเท่านั้น มีแค่เธอกับเพื่อน ๆ ใน Penpal ที่ได้อ่าน เราดูแลความทรงจำของเธออย่างอบอุ่นและปลอดภัย
          </p>
        </div>
        <div className="mt-3 divide-y divide-border/60">
          {["จัดการรูปภาพ", "จัดการความทรงจำ", "ดาวน์โหลดไดอารี่"].map((item) => (
            <button
              key={item}
              type="button"
              className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-foreground/90 transition-colors hover:text-primary"
            >
              {item}
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

function Field({ label, hint, children }: { label: string; hint?: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-foreground">
        {hint}
        {label}
      </span>
      {children}
    </label>
  )
}
