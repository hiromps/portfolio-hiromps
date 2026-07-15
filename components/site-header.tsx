"use client"

import * as React from "react"
import Link from "next/link"
import { Github, Twitter } from "lucide-react"
import { nav, site, socials } from "@/lib/data/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false)
  const [active, setActive] = React.useState<string>("")

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // scrollspy: 現在ビューポート中央にあるセクションをナビでハイライト（wayfinding）
  React.useEffect(() => {
    const ids = nav.map((n) => n.href.replace("#", ""))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: "-45% 0px -55% 0px" }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out-strong",
        scrolled
          ? "glass border-b border-border/50 shadow-[0_1px_0_0_hsl(var(--foreground)/0.04),0_8px_30px_-12px_rgba(0,0,0,0.5)]"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="#top"
          className="press font-display text-lg font-bold tracking-tight"
          aria-label={`${site.name} トップへ`}
        >
          {site.name}
          <span className="text-primary">.</span>
        </Link>

        <nav className="hidden items-center gap-8 sm:flex" aria-label="メイン">
          {nav.map((item) => {
            const isActive = active === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative font-mono text-xs uppercase tracking-widest transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {/* 現在地インジケータ */}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px w-full origin-left bg-primary transition-transform duration-300 ease-out-strong",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="press text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={socials.x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="press text-muted-foreground transition-colors hover:text-foreground"
          >
            <Twitter className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}
