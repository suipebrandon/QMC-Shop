import { SiteNav } from "@/components/site-nav"
import { ProductDetail } from "@/components/product-detail"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient color glow bottom-left, echoing the screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-fuchsia-600/40 via-purple-600/30 to-transparent blur-3xl"
      />
      <SiteNav />
      <ProductDetail />
    </main>
  )
}
