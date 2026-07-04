import { Reveal } from "@/components/reveal"
import { tools, statusLabel } from "@/lib/data/products"
import { cn } from "@/lib/utils"

export function Tools() {
  return (
    <section id="tools" className="scroll-mt-16 border-t border-border/40 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            TOOLS
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            自動化ツール & サイドプロジェクト
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            AutoTouch / Lua を中心とした iPhone 自動化ツール群と、実験的なサイドプロジェクト。
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, index) => (
            <Reveal key={tool.slug} delay={(index % 3) * 0.1}>
              <article className="group flex h-full flex-col rounded-lg border border-border/60 bg-card p-6 transition-colors duration-300 hover:border-border">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-md font-mono text-sm font-bold",
                      tool.accent.bg,
                      tool.accent.text
                    )}
                  >
                    {tool.name.charAt(0)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <span className={cn("h-1.5 w-1.5 rounded-full", tool.accent.dot)} />
                    {statusLabel[tool.status]}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight">
                  {tool.name}
                </h3>
                <p className={cn("mt-1 font-mono text-xs", tool.accent.text)}>
                  {tool.tagline}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {tool.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-border/60 bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
