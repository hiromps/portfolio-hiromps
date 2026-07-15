import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { Parallax } from "@/components/parallax"
import { saasProducts, statusLabel, type Product } from "@/lib/data/products"
import { cn } from "@/lib/utils"

// アクセントグラデーションのビジュアルパネル。ロゴがあれば中央に、なければタイポグラフィで表現
function ProductVisual({ product }: { product: Product }) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] w-full flex-col rounded-lg border border-border/60 bg-gradient-to-br to-transparent p-8 transition-colors duration-500 ease-out-strong group-hover:border-border",
        product.accent.glow,
        product.logo ? "items-center justify-center" : "items-start justify-end"
      )}
    >
      <span
        className={cn(
          "absolute left-8 top-8 font-mono text-xs uppercase tracking-widest",
          product.accent.text
        )}
      >
        {product.slug}
      </span>
      {product.logo ? (
        <Image
          src={product.logo}
          alt={`${product.name} のロゴ`}
          width={256}
          height={256}
          className="h-28 w-28 rounded-[22%] shadow-2xl shadow-black/50 transition-transform duration-500 ease-out-strong group-hover:scale-[1.04] sm:h-32 sm:w-32"
        />
      ) : (
        <span className="font-display text-3xl font-bold tracking-tight text-foreground/90 sm:text-4xl">
          {product.name}
        </span>
      )}
    </div>
  )
}

function ProductRow({ product, index }: { product: Product; index: number }) {
  const reversed = index % 2 === 1

  return (
    <Reveal>
      <article
        className={cn(
          "grid items-center gap-8 lg:grid-cols-2 lg:gap-16",
          reversed && "lg:[&>*:first-child]:order-2"
        )}
      >
        {/* ビジュアル: スクロールで縦にドリフト（parallax）、ホバーでグローが灯り浮上する */}
        <Parallax offset={26} className="group relative">
          <div
            className={cn(
              "absolute -inset-4 rounded-xl bg-gradient-to-br to-transparent opacity-0 blur-2xl transition-opacity duration-500 ease-out-strong group-hover:opacity-70",
              product.accent.glow
            )}
          />
          <div className="relative transition-transform duration-500 ease-out-strong motion-safe:group-hover:-translate-y-1">
            <ProductVisual product={product} />
          </div>
        </Parallax>

        {/* テキスト */}
        <div>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs",
                product.accent.bg,
                product.accent.border,
                product.accent.text
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  product.accent.dot,
                  // 運用中はステータスドットが穏やかに脈打つ（pulse）
                  product.status === "live" && "motion-safe:animate-pulse"
                )}
              />
              {statusLabel[product.status]}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {product.name}
          </h3>
          <p className={cn("mt-1 font-mono text-sm", product.accent.text)}>
            {product.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {product.tech.map((tech) => (
              <li
                key={tech}
                className="rounded border border-border/60 bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>

          {product.url && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "press group/link mt-8 inline-flex items-center gap-1 font-medium transition-opacity hover:opacity-80",
                product.accent.text
              )}
            >
              サイトを見る
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out-strong group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export function Products() {
  return (
    <section id="products" className="scroll-mt-16 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            PRODUCTS
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            運用中のプロダクト
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            現在本番稼働している SaaS とサービス。開発から決済、インフラ運用まで、すべて個人で行っています。
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-24 lg:gap-32">
          {saasProducts.map((product, index) => (
            <ProductRow key={product.slug} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
