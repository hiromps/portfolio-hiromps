// サイト全体の基本情報・ナビ・ソーシャルリンクの単一情報源

export const site = {
  name: "hiromps",
  logo: "hiromps.",
  url: "https://hiromps.dev",
  title: "hiromps — インディープロダクトスタジオ",
  description:
    "SaaS と iPhone 自動化ツールをひとりで開発・運用するインディープロダクトスタジオ。SMM パネル SaaS、ライセンス管理システム、AutoTouch 自動化ツールなどを公開中。",
  keywords:
    "hiromps, SaaS, SMMパネル, iPhone自動化, AutoTouch, Lua, インディーメーカー, 個人開発",
  eyebrow: "INDIE PRODUCT STUDIO",
  heroTitle: "SaaS と自動化ツールを、\nひとりで作って運用しています。",
  heroLead:
    "企画・開発・決済・インフラ・運用まですべて個人で。SNS マーケティング SaaS から iPhone 自動化ツールまで、動き続けるプロダクトを作っています。",
} as const

export const nav = [
  { label: "Products", href: "#products" },
  { label: "Tools", href: "#tools" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const

export const socials = {
  github: { label: "GitHub", url: "https://github.com/hiromps", handle: "@hiromps" },
  x: { label: "X", url: "https://x.com/hiromps_dev", handle: "@hiromps_dev" },
  email: { label: "Email", url: "mailto:contact@hiromps.dev", handle: "contact@hiromps.dev" },
} as const
