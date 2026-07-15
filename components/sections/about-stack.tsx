import { Reveal, Stagger, StaggerItem } from "@/components/reveal"
import { about, stack } from "@/lib/data/stack"

export function AboutStack() {
  return (
    <section
      id="about"
      className="scroll-mt-16 overflow-hidden border-t border-border/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
              {about.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {about.heading}
            </h2>
            {about.body.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                STACK
              </p>
            </Reveal>
            {/* チップは1つずつカスケードで登場（stagger）。ホバーで持ち上がる */}
            <Stagger className="mt-6 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <StaggerItem key={tech} y={10}>
                  <span className="inline-block rounded-md border border-border/60 bg-card px-3 py-1.5 font-mono text-sm text-muted-foreground transition-[transform,color,border-color] duration-200 ease-out-strong hover:border-primary/40 hover:text-foreground motion-safe:hover:-translate-y-0.5">
                    {tech}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>

      {/* 技術スタックの marquee バンド（装飾。上のリストと重複するため a11y からは隠す） */}
      <div
        aria-hidden
        className="marquee-mask relative mt-16 flex select-none overflow-hidden"
      >
        <div className="marquee-track gap-3 pr-3">
          {[...stack, ...stack].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="whitespace-nowrap rounded-full border border-border/50 px-4 py-1.5 font-mono text-sm text-muted-foreground/70"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
