import { ScrollProgress } from "@/components/scroll-progress"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/sections/hero"
import { Products } from "@/components/sections/products"
import { Tools } from "@/components/sections/tools"
import { AboutStack } from "@/components/sections/about-stack"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main className="relative">
        <Hero />
        <Products />
        <Tools />
        <AboutStack />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
