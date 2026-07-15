"use client"

import { motion, useScroll, useSpring } from "framer-motion"

// scroll-driven: ページ最上部の読了プログレスバー。
// スクロール位置に直結する（振動しない）ので reduced-motion でも安全。
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary/80"
    />
  )
}
