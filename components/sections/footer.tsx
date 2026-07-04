import { ArrowUpRight } from "lucide-react"
import { site, socials } from "@/lib/data/site"
import { saasProducts } from "@/lib/data/products"

export function Footer() {
  const linkedProducts = saasProducts.filter((p) => p.url)

  return (
    <footer className="border-t border-border/40 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold tracking-tight">
            {site.name}
            <span className="text-primary">.</span>
          </p>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. Deployed on Cloudflare Pages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {linkedProducts.map((product) => (
            <a
              key={product.slug}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {product.name}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
          {Object.values(socials).map((social) => (
            <a
              key={social.label}
              href={social.url}
              {...(social.url.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
