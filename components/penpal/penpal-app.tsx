"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { TopBar } from "@/components/penpal/top-bar"
import { SideNav } from "@/components/penpal/side-nav"
import { BottomNav } from "@/components/penpal/bottom-nav"
import { HomeFeed } from "@/components/penpal/home-feed"
import { GalleryView } from "@/components/penpal/gallery-view"
import { MemoryTimeline } from "@/components/penpal/memory-timeline"
import { ProfileView } from "@/components/penpal/profile-view"
import { CreateDiaryModal } from "@/components/penpal/create-diary-modal"
import { DIARY_ENTRIES, type DiaryEntry } from "@/lib/penpal-data"

export type View = "home" | "gallery" | "memories" | "profile"

export function PenpalApp() {
  const [view, setView] = useState<View>("home")
  const [composing, setComposing] = useState(false)
  const [entries, setEntries] = useState<DiaryEntry[]>(DIARY_ENTRIES)

  function handlePublish(entry: DiaryEntry) {
    setEntries((prev) => [entry, ...prev])
    setView("home")
  }

  function select(v: View) {
    setView(v)
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBar onProfile={() => select("profile")} />

      <div className="mx-auto flex max-w-5xl gap-8 px-4">
        <SideNav active={view} onSelect={select} onCompose={() => setComposing(true)} />

        <main className="min-w-0 flex-1 pb-28 pt-5 md:pb-10">
          <div className="mx-auto max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {view === "home" && (
                  <HomeFeed entries={entries} onCompose={() => setComposing(true)} showBirthday />
                )}
                {view === "gallery" && <GalleryView />}
                {view === "memories" && <MemoryTimeline />}
                {view === "profile" && <ProfileView />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <BottomNav active={view} onSelect={select} onCompose={() => setComposing(true)} />

      <CreateDiaryModal open={composing} onClose={() => setComposing(false)} onPublish={handlePublish} />
    </div>
  )
}
