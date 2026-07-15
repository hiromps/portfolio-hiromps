import { Github, Mail, Twitter, ArrowUpRight } from "lucide-react"
import { Reveal, Stagger, StaggerItem } from "@/components/reveal"
import { socials } from "@/lib/data/site"

const links = [
  { ...socials.github, icon: Github, external: true },
  { ...socials.x, icon: Twitter, external: true },
  { ...socials.email, icon: Mail, external: false },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-border/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            CONTACT
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            お問い合わせ
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            プロダクトへのフィードバックやお問い合わせは、以下からお気軽にどうぞ。
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <StaggerItem key={link.label} className="h-full">
              <a
                href={link.url}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="press group flex h-full items-center justify-between rounded-lg border border-border/60 bg-card p-5 transition-[transform,border-color] duration-300 ease-out-strong hover:border-primary/40 motion-safe:hover:-translate-y-1"
              >
                <span className="flex items-center gap-4">
                  <link.icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                  <span>
                    <span className="block text-sm font-medium">{link.label}</span>
                    <span className="block font-mono text-xs text-muted-foreground">
                      {link.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
