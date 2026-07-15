"use client"

import * as React from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"

// Hero 背景の装飾レイヤー。マウス位置にグローが spring で追従する（parallax）。
// 装飾に徹しているので、pointer:fine かつ reduced-motion でない時だけ動かす（Emil の判断枠）。
export function HeroAmbient() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 })
  const y = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 })

  React.useEffect(() => {
    if (reduce) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    const onMove = (e: MouseEvent) => {
      // 画面中心からのずれを ±40px の視差に変換
      mx.set((e.clientX / window.innerWidth - 0.5) * 40)
      my.set((e.clientY / window.innerHeight - 0.5) * 40)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [reduce, mx, my])

  return (
    <>
      {/* 上方に向かって消えるドットグリッド */}
      <div className="bg-dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      {/* 中央上のグロー。wrapper が中央寄せを担い、内側 motion.div が視差を担う（transform 競合回避） */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
        <motion.div
          style={{ x, y }}
          className="animate-aurora h-96 w-96 rounded-full bg-primary opacity-[0.14] blur-[140px]"
        />
      </div>
    </>
  )
}
