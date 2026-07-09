"use client"

import { motion } from "motion/react"
import { Avatar } from "@/components/penpal/avatar"
import { agentById, type AgentComment as AgentCommentType } from "@/lib/penpal-data"

export function AgentComment({ comment, index = 0 }: { comment: AgentCommentType; index?: number }) {
  const agent = agentById(comment.agentId)
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.3 }}
      className="flex items-start gap-2.5"
    >
      <Avatar src={agent.avatar} alt={agent.name} size={32} />
      <div className="rounded-2xl rounded-tl-sm bg-secondary/70 px-3.5 py-2.5">
        <p className="text-[13px] font-bold text-foreground">{agent.name}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-foreground/90">{comment.text}</p>
      </div>
    </motion.div>
  )
}
