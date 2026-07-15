"use client"

import * as React from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import { cn } from "@/lib/utils"

// スクロールに連動して要素を縦にドリフトさせる parallax。
// ビューポート内を通過する間に +offset → -offset へ移動する。
export function Parallax({
  children,
  className,
  offset = 40,
}: {
  children: React.ReactNode
  className?: string
  offset?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [offset, -offset]
  )

  return (
    <motion.div ref={ref} style={{ y }} className={cn(className)}>
      {children}
    </motion.div>
  )
}
