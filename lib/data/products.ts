// 全プロダクト情報の単一情報源。
// accent は Tailwind の purge 対策として完全なクラス文字列で保持する(動的生成禁止)。

export type ProductStatus = "live" | "beta" | "internal"

export type Product = {
  slug: string
  name: string
  tagline: string
  description: string
  category: "saas" | "tool"
  status: ProductStatus
  url?: string
  logo?: string // 正方形のアプリロゴ(/smartgram.png 等)。ビジュアルパネル中央に表示
  tech: readonly string[]
  accent: {
    text: string // アクセント文字色
    bg: string // アイコン・タグ背景
    border: string // タグ枠線
    glow: string // プレースホルダービジュアルのグラデーション(from/via)
    dot: string // ステータスドット
  }
}

export const statusLabel: Record<ProductStatus, string> = {
  live: "運用中",
  beta: "開発中",
  internal: "非公開運用",
}

export const saasProducts: readonly Product[] = [
  {
    slug: "smmsmart",
    name: "smmsmart",
    tagline: "マルチテナント型 SMM パネル SaaS",
    description:
      "販売店が独自ドメインで自分の SMM パネルを開設・運営できるホワイトレーベル SaaS。テナントごとの決済ゲートウェイ設定、サブスクリプション課金、AI 記事生成までをワンストップで提供しています。",
    category: "saas",
    status: "live",
    tech: ["Next.js", "Prisma", "Supabase", "Stripe", "PayPal", "Heleket"],
    accent: {
      text: "text-cyan-400",
      bg: "bg-cyan-400/10",
      border: "border-cyan-400/20",
      glow: "from-cyan-500/25 via-cyan-500/5",
      dot: "bg-cyan-400",
    },
  },
  {
    slug: "socialgoodworld",
    name: "socialgoodworld",
    tagline: "SNS マーケティングパネル",
    description:
      "SNS のフォロワー・エンゲージメント施策を提供する SMM パネル。AI によるブログ記事の自動生成と SEO 集客の仕組みを備え、本番運用中です。",
    category: "saas",
    status: "live",
    url: "https://socialgoodworld.com",
    logo: "/socialgoodworld.png",
    tech: ["Next.js", "Supabase", "Stripe", "PayPal"],
    accent: {
      text: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
      glow: "from-emerald-500/25 via-emerald-500/5",
      dot: "bg-emerald-400",
    },
  },
  {
    slug: "smartgram",
    name: "smartgram",
    tagline: "ライセンス管理 & 販売サイト",
    description:
      "iPhone 自動化ツール SocialTouch / Smartgram のライセンス発行・管理と販売を行うサイト。Cloudflare Pages + Functions によるエッジ構成で運用しています。",
    category: "saas",
    status: "live",
    logo: "/smartgram.png",
    tech: ["Next.js", "Cloudflare Pages", "Supabase", "Stripe"],
    accent: {
      text: "text-violet-400",
      bg: "bg-violet-400/10",
      border: "border-violet-400/20",
      glow: "from-violet-500/25 via-violet-500/5",
      dot: "bg-violet-400",
    },
  },
  {
    slug: "license-server",
    name: "Matrix / SocialTouch License Server",
    tagline: "自作ツールのライセンス認証基盤",
    description:
      "販売中の AutoTouch ツール群のライセンス認証・期限管理を担う API サーバー。自宅の Raspberry Pi 上で 24 時間稼働し、PayPal 決済と連携しています。",
    category: "saas",
    status: "live",
    tech: ["Express", "PostgreSQL", "Sequelize", "Raspberry Pi"],
    accent: {
      text: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
      glow: "from-amber-500/25 via-amber-500/5",
      dot: "bg-amber-400",
    },
  },
]

export const tools: readonly Product[] = [
  {
    slug: "vibetouch",
    name: "VibeTouch",
    tagline: "画像認識対応 Lua スクリプト生成ツール",
    description:
      "AutoTouch 向けの高機能スクリプトを GUI で組み立てられる生成ツール。OpenCV による画像認識と多言語対応を備えています。",
    category: "tool",
    status: "internal",
    tech: ["Python", "OpenCV", "Lua"],
    accent: {
      text: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/20",
      glow: "from-orange-500/25 via-orange-500/5",
      dot: "bg-orange-400",
    },
  },
  {
    slug: "nocode-builder",
    name: "AutoTouch NoCode Builder",
    tagline: "ノーコード Lua スクリプトビルダー",
    description:
      "プログラミング不要で iPhone 自動化スクリプトを作成できるビルダー。画像タップ・OCR に対応しています。",
    category: "tool",
    status: "internal",
    tech: ["Python", "Tkinter", "Lua"],
    accent: {
      text: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/20",
      glow: "from-orange-500/25 via-orange-500/5",
      dot: "bg-orange-400",
    },
  },
  {
    slug: "luastudio",
    name: "LuaStudio",
    tagline: "AutoTouch Lua 開発 IDE",
    description:
      "Instagram 自動化スクリプトの開発に特化した Lua 開発環境。編集からデバッグまでを一体化しています。",
    category: "tool",
    status: "internal",
    tech: ["Lua", "AutoTouch"],
    accent: {
      text: "text-rose-400",
      bg: "bg-rose-400/10",
      border: "border-rose-400/20",
      glow: "from-rose-500/25 via-rose-500/5",
      dot: "bg-rose-400",
    },
  },
  {
    slug: "iphone-macro",
    name: "iPhone 自動化マクロ",
    tagline: "AutoTouch による SNS 自動化マクロ群",
    description:
      "Instagram をはじめとする SNS 操作を自動化する Lua マクロ群。ツール販売事業の基盤となっている資産です。",
    category: "tool",
    status: "live",
    tech: ["Lua", "AutoTouch"],
    accent: {
      text: "text-sky-400",
      bg: "bg-sky-400/10",
      border: "border-sky-400/20",
      glow: "from-sky-500/25 via-sky-500/5",
      dot: "bg-sky-400",
    },
  },
  {
    slug: "shindanshi-pwa",
    name: "診断士学習 PWA",
    tagline: "中小企業診断士向け学習アプリ",
    description:
      "スキマ時間で過去問演習ができる学習支援 PWA。オフラインでも使えるモバイルファースト設計です。",
    category: "tool",
    status: "beta",
    tech: ["Next.js", "PWA", "Supabase"],
    accent: {
      text: "text-teal-400",
      bg: "bg-teal-400/10",
      border: "border-teal-400/20",
      glow: "from-teal-500/25 via-teal-500/5",
      dot: "bg-teal-400",
    },
  },
  {
    slug: "ai-bot",
    name: "AI 自動化ボット",
    tagline: "LLM 活用の運用自動化ボット",
    description:
      "LLM を活用して SNS 運用やカスタマー対応を自動化するボット。記事生成からレポーティングまでを省力化します。",
    category: "tool",
    status: "internal",
    tech: ["Node.js", "LLM API"],
    accent: {
      text: "text-fuchsia-400",
      bg: "bg-fuchsia-400/10",
      border: "border-fuchsia-400/20",
      glow: "from-fuchsia-500/25 via-fuchsia-500/5",
      dot: "bg-fuchsia-400",
    },
  },
]

// Hero のスタット行(データから算出して二重管理を防ぐ)
export const stats = [
  { value: `${saasProducts.filter((p) => p.status === "live").length}`, label: "運用中の SaaS / サービス" },
  { value: `${tools.length}+`, label: "開発した自動化ツール" },
  { value: "24/7", label: "自宅サーバーで稼働中" },
] as const
