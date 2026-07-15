import type { VideoItem } from "@/components/InsidePovCarousel"

// 3D 動画カルーセルに流す動画の単一情報源。
//
// ⚠ 現在は snshunter 由来の外部デモ動画（プレースホルダー）。
//    自分のプロダクトのデモに差し替える手順:
//      1) public/videos/ に mp4 を置く（縦長 9:16 前後が映える）
//      2) 下の DEMO_SRCS を ["/videos/smmsmart.mp4", ...] に変更
//      3) 任意で poster（読み込み前の静止画）を { src, poster } で指定
const DEMO_SRCS = [
  "https://framerusercontent.com/assets/Ka4uvsySyV6xRfbADFjOfY05oI.mp4",
  "https://framerusercontent.com/assets/q78mA0acOsIJNj3DlCAkTki1Q.mp4",
  "https://framerusercontent.com/assets/Y34ioXJM4NAksBwI5LTrXKLDQo.mp4",
  "https://framerusercontent.com/assets/I79BMu612Ql6U6ZEnxtGiJb2quA.mp4",
  "https://framerusercontent.com/assets/Vw9JARyCwKwQJrN4yfKL0ERYOwQ.mp4",
  "https://framerusercontent.com/assets/dA5EbUbTb93Di1jHGQgvFX80b8.mp4",
  "https://framerusercontent.com/assets/qVZpsvNejRc1NHMIbM19uhHiks.mp4",
  "https://framerusercontent.com/assets/jRjv2iSDeWi3cvyLlAOqoT0jk.mp4",
  "https://framerusercontent.com/assets/RJU8e0NgjqGcEZV5Z4PuTQjkS8.mp4",
  "https://framerusercontent.com/assets/QxSN4iUsvu5UJqmkep9KzGN3Xw.mp4",
]

// 14枚を循環割当（中央付近に7枚見える密度。step = 360/14 ≒ 25.7deg を維持）
export const showcaseVideos: VideoItem[] = Array.from({ length: 14 }, (_, i) => ({
  src: DEMO_SRCS[i % DEMO_SRCS.length],
  alt: `プロダクトデモ ${i + 1}`,
}))
