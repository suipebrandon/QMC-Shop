"use client"

import { useState } from "react"
import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { colorways, sizes, product, angleViews, type Colorway, type AngleView } from "@/lib/product"
import { VariantCarousel } from "@/components/variant-carousel"
import { AngleStrip } from "@/components/angle-strip"

export function ProductDetail() {
  const [active, setActive] = useState<Colorway>(colorways[0])
  const [activeColor, setActiveColor] = useState<string>(colorways[0].id)
  const [angleId, setAngleId] = useState<string>(angleViews[0].id)
  const [size, setSize] = useState<number>(40)

  const angle = angleViews.find((a) => a.id === angleId) ?? angleViews[0]
  // The angle views belong to the hero (White / Red) shoe. When a non-default
  // angle is selected, it drives the hero image; otherwise the colorway does.
  const isAngleView = angleId !== angleViews[0].id
  const heroImage = isAngleView ? angle.image : active.image
  const heroRotate = isAngleView ? angle.rotate : -18
  const heroAlt = isAngleView
    ? `${product.name} — ${angle.label} view`
    : `${product.name} in ${active.name}`
  // re-trigger the fade animation on any change
  const heroKey = isAngleView ? `angle-${angle.id}` : `color-${active.id}`

  function selectColorway(c: Colorway) {
    setActive(c)
    setActiveColor(c.id)
    setAngleId(angleViews[0].id)
  }

  function selectVariant(v: Colorway) {
    setActive(v)
    // sync swatch if the variant matches one of the colorways
    const match = colorways.find((c) => c.id === v.id)
    setActiveColor(match ? match.id : "")
    setAngleId(angleViews[0].id)
  }

  function selectAngle(a: AngleView) {
    setAngleId(a.id)
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-12 md:px-10 lg:px-14">
    <section className="relative flex min-h-[calc(100vh-220px)] flex-col items-center lg:flex-row lg:items-stretch">
      {/* Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 select-none text-[28vw] font-black leading-none tracking-tighter text-foreground/[0.035] lg:text-[18rem]"
      >
        QMC
      </span>

      {/* Left: product info */}
      <div className="relative z-10 flex w-full max-w-xs flex-col justify-center py-8 text-center sm:max-w-sm lg:py-0 lg:text-left">
        <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight">
          {product.name}
        </h1>
        <p className="mt-3 text-3xl font-bold text-foreground/90">{product.price}</p>

        {/* Colors */}
        <div className="mt-8">
          <p className="text-sm font-semibold text-muted-foreground">Colors</p>
          <div className="mt-3 flex items-center justify-center gap-3 lg:justify-start">
            {colorways.map((c) => {
              const isActive = activeColor === c.id
              return (
                <button
                  key={c.id}
                  onClick={() => selectColorway(c)}
                  aria-label={`Color ${c.name}`}
                  aria-pressed={isActive}
                  className={`relative h-6 w-6 rounded-full ring-offset-2 ring-offset-background transition-transform hover:scale-110 ${
                    isActive ? "ring-2 ring-foreground" : "ring-1 ring-border"
                  }`}
                  style={{ backgroundColor: c.swatch }}
                />
              )
            })}
          </div>
        </div>

        {/* Size */}
        <div className="mt-7">
          <p className="text-sm font-semibold text-muted-foreground">Size</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            {sizes.map((s) => {
              const isActive = size === s
              return (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-label={`EU size ${s}`}
                  aria-pressed={isActive}
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-foreground text-background"
                      : "text-foreground ring-1 ring-border hover:ring-foreground/40"
                  }`}
                >
                  {s}
                </button>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <button className="group mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold uppercase tracking-wide text-primary-foreground shadow-[0_10px_30px_-8px_rgba(249,115,22,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-8px_rgba(249,115,22,0.85)] active:translate-y-0">
          <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
          Add to Cart
        </button>

        <p className="mt-5 text-xs font-medium tracking-wide text-muted-foreground">
          {product.location} • Wholesale Available
        </p>
      </div>

      {/* Center: hero shoe with geometric planes */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-6">
        {/* Geometric accent planes */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-[420px] w-[420px]">
            <div
              className="absolute left-1/2 top-1/2 h-20 w-72 rounded-sm bg-gradient-to-r from-indigo-600 to-fuchsia-500 opacity-90 blur-[0.5px]"
              style={{ transform: "translate(-30%, -120%) rotate(-35deg)" }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-20 w-72 rounded-sm bg-gradient-to-r from-violet-600 to-pink-500 opacity-90 blur-[0.5px]"
              style={{ transform: "translate(-52%, -25%) rotate(-35deg)" }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-20 w-72 rounded-sm bg-gradient-to-r from-rose-500 to-orange-400 opacity-90 blur-[0.5px]"
              style={{ transform: "translate(-74%, 70%) rotate(-35deg)" }}
            />
          </div>
        </div>

        {/* Shoe */}
        <div key={heroKey} className="relative animate-[fadeInShoe_0.45s_ease-out]">
          <Image
            src={heroImage || "/placeholder.svg"}
            alt={heroAlt}
            width={720}
            height={520}
            priority
            style={{ transform: `rotate(${heroRotate}deg)` }}
            className="h-auto w-[min(80vw,640px)] object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)] transition-transform duration-500"
          />
        </div>
      </div>

      {/* Right: circular variant carousel */}
      <div className="relative z-10 hidden items-center lg:flex">
        <VariantCarousel activeId={active.id} onSelect={selectVariant} />
      </div>
    </section>

    {/* Multi-angle views strip */}
    <AngleStrip activeId={angleId} onSelect={selectAngle} />
    </div>
  )
}
