import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { site, socials } from "@/lib/data/site"
import { stats } from "@/lib/data/products"

// ファーストビューは JS に依存しない CSS アニメーションで表示する
// (framer-motion だと no-JS 環境やクローラーで opacity:0 のまま残るため)
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-40 lg:pb-32 lg:pt-48">
      {/* 背景装飾: ドットグリッド + グロー */}
      <div className="bg-dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="bg-glow left-1/2 top-0 h-96 w-96 -translate-x-1/2 bg-primary" />

      <div className="relative mx-auto max-w-6xl px-6">
        <p className="animate-fade-in-up font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {site.eyebrow}
        </p>

        <h1
          className="animate-fade-in-up mt-6 whitespace-pre-line font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.1s" }}
        >
          {site.heroTitle}
        </h1>

        <p
          className="animate-fade-in-up mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "0.2s" }}
        >
          {site.heroLead}
        </p>

        <div
          className="animate-fade-in-up mt-10 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <Button asChild size="lg" className="rounded-full font-medium">
            <a href="#products">
              プロダクトを見る
              <ArrowDown className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <a href={socials.github.url} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        </div>

        <dl
          className="animate-fade-in-up mt-20 grid grid-cols-1 gap-8 border-t border-border/60 pt-10 sm:grid-cols-3"
          style={{ animationDelay: "0.4s" }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="font-display text-4xl font-bold text-foreground">
                {stat.value}
              </dd>
              <dt className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
