"use client"

import { MotionConfig, motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

export function Entrance({ children, className }: { children: ReactNode; className: string }) {
  const reduce = useReducedMotion()
  return <MotionConfig reducedMotion="user">
    <motion.div className={className} initial={false} animate={reduce ? undefined : { y: [6, 0], opacity: [0.82, 1] }}
      transition={{ duration: 0.35, ease: "easeOut" }}>{children}</motion.div>
  </MotionConfig>
}
