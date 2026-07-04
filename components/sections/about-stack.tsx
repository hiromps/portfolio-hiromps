import { Reveal } from "@/components/reveal"
import { about, stack } from "@/lib/data/stack"

export function AboutStack() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border/40 py-24 lg:py-32">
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
              <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              STACK
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border/60 bg-card px-3 py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
