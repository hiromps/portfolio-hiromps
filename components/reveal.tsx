"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"

// Emil の強いイージング曲線（組み込み easeOut は弱い）
const EASE_OUT = [0.23, 1, 0.32, 1] as const

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}

// スクロールで表示領域に入ったら立ち上がる共通ラッパー（scroll reveal）
export function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      data-reveal
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

// 複数要素をカスケードで見せる stagger コンテナ
const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
}

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

// stagger の各アイテム（親の show を継承）
export function StaggerItem({
  children,
  className,
  y = 18,
}: {
  children: React.ReactNode
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  const itemVariants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_OUT },
    },
  }
  return (
    <motion.div data-reveal variants={itemVariants} className={cn(className)}>
      {children}
    </motion.div>
  )
}
