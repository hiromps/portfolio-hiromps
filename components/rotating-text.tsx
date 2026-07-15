"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

const EASE_OUT = [0.23, 1, 0.32, 1] as const

// 一定間隔で単語を切り替える（text morph）。blur + y でなめらかに入れ替わる。
export function RotatingText({
  words,
  className,
  interval = 2200,
}: {
  words: readonly string[]
  className?: string
  interval?: number
}) {
  const [index, setIndex] = React.useState(0)
  const reduce = useReducedMotion()

  React.useEffect(() => {
    if (words.length <= 1) return
    const id = setInterval(
      () => setIndex((v) => (v + 1) % words.length),
      interval
    )
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span className={cn("relative inline-block align-baseline", className)}>
      {/* レイアウトを安定させるため最長語で幅を確保（透明ゴースト） */}
      <span aria-hidden className="invisible whitespace-nowrap">
        {words.reduce((a, b) => (a.length >= b.length ? a : b), "")}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          className="absolute inset-0 whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.36, ease: EASE_OUT }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
