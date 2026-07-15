"use client"

import * as React from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"

// number ticker: 先頭の整数だけを数え上げ、接尾辞（"+"・"/7" 等）はそのまま残す。
// SSR とマウント前は最終値を描画するので、no-JS・クローラーでも数値が読める。
export function Counter({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const reduce = useReducedMotion()

  const match = value.match(/^(\d+)(.*)$/)
  const numeric = match !== null
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ""

  // 初期値は最終値（ハイドレーション不一致を避け、no-JS でも正しい数字）
  const [display, setDisplay] = React.useState(target)

  React.useEffect(() => {
    if (!numeric || reduce || !inView) return
    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [numeric, reduce, inView, target])

  if (!numeric) return <span className={className}>{value}</span>

  return (
    <span ref={ref} className={className}>
      <span className="tabular">{display}</span>
      {suffix}
    </span>
  )
}
