import { ChevronDown } from "lucide-react"

// ヒーロー下端のスクロール誘導。控えめに上下する。
export function ScrollCue() {
  return (
    <div className="flex flex-col items-center gap-2 text-muted-foreground">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
        Scroll
      </span>
      <ChevronDown className="h-4 w-4 motion-safe:animate-bounce" />
    </div>
  )
}
