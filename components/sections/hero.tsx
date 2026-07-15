import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroAmbient } from "@/components/hero-ambient"
import { Counter } from "@/components/counter"
import { RotatingText } from "@/components/rotating-text"
import { ScrollCue } from "@/components/scroll-cue"
import InsidePovCarousel from "@/components/InsidePovCarousel"
import { site, socials } from "@/lib/data/site"
import { stats } from "@/lib/data/products"
import { showcaseVideos } from "@/lib/data/showcase"

// 開発者の「今の注力」をコード風に切り替え表示する単語群
const FOCI = [
  "マルチテナント SaaS",
  "決済インフラ",
  "iPhone 自動化",
  "AI 記事 SEO",
  "セルフホスティング",
] as const

// ファーストビューのテキストは JS 非依存の CSS アニメーションで表示する
// （framer-motion だと no-JS 環境やクローラーで opacity:0 のまま残るため）。
// 全体を中央揃えにし、主役ビジュアルの 3D 動画カルーセルを全幅で配置する。
export function Hero() {
  const titleLines = site.heroTitle.split("\n")

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-36 lg:pt-44">
      {/* 背景装飾（クライアント: マウス追従グロー） */}
      <HeroAmbient />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <p className="animate-fade-in-up font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {site.eyebrow}
        </p>

        {/* 見出しはマスク越しに1行ずつ立ち上がる（clip line-reveal + stagger） */}
        <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {titleLines.map((line, i) => (
            <span key={i} className="line-mask">
              <span
                className="block animate-line-rise"
                style={{ animationDelay: `${0.1 + i * 0.11}s` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* 開発者っぽいコード行 + 点滅カーソル（注力領域が切り替わる） */}
        <p
          className="animate-fade-in-up mt-7 flex items-center justify-center font-mono text-sm sm:text-base"
          style={{ animationDelay: "0.38s" }}
        >
          <span className="text-muted-foreground">const</span>
          <span className="mx-1.5 text-sky-400">focus</span>
          <span className="text-muted-foreground">=</span>
          <span className="ml-1.5 text-primary">
            &quot;
            <RotatingText words={FOCI} />
            &quot;
          </span>
          <span
            aria-hidden
            className="ml-1 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] bg-primary motion-safe:animate-blink"
          />
        </p>

        <p
          className="animate-fade-in-up mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "0.5s" }}
        >
          {site.heroLead}
        </p>

        <div
          className="animate-fade-in-up mt-10 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: "0.6s" }}
        >
          <Button asChild size="lg" className="group rounded-full font-medium">
            <a href="#products">
              プロダクトを見る
              <ArrowDown className="ml-2 h-4 w-4 transition-transform duration-300 ease-out-strong group-hover:translate-y-0.5" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <a href={socials.github.url} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        </div>
      </div>

      {/* 3D 動画カルーセル（全幅・ヒーローの主役ビジュアル）。
          ドラッグ / スワイプ / キーボードで回転、離すと慣性で滑る。 */}
      <div
        className="animate-fade-in relative mt-14 w-full lg:mt-16"
        style={{ animationDelay: "0.66s" }}
      >
        <InsidePovCarousel videos={showcaseVideos} autoRotate interactive />
      </div>

      <div className="relative mx-auto max-w-4xl px-6">
        <dl
          className="animate-fade-in-up mt-10 grid grid-cols-1 gap-8 border-t border-border/60 pt-10 text-center sm:grid-cols-3"
          style={{ animationDelay: "0.74s" }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="font-display text-4xl font-bold text-foreground">
                <Counter value={stat.value} />
              </dd>
              <dt className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        <div
          className="animate-fade-in mt-14 flex justify-center"
          style={{ animationDelay: "0.9s" }}
        >
          <ScrollCue />
        </div>
      </div>
    </section>
  )
}
