"use client"

import Image from "next/image"
import { variants, type Colorway } from "@/lib/product"

type Props = {
  activeId: string
  onSelect: (v: Colorway) => void
}

export function VariantCarousel({ activeId, onSelect }: Props) {
  const n = variants.length
  // Spread the thumbnails along a vertical arc that bulges to the left.
  const spreadDeg = 150
  const radius = 150 // px

  return (
    <div
      className="pointer-events-none relative hidden h-[460px] w-[200px] lg:block"
      aria-label="Color variants"
    >
      {/* Curved guide line */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 200 460"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M150 30 A 200 200 0 0 0 150 430"
          stroke="oklch(1 0 0 / 0.18)"
          strokeWidth="1.5"
          strokeDasharray="2 6"
          strokeLinecap="round"
        />
      </svg>

      {variants.map((v, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1)
        const angle = (-spreadDeg / 2 + t * spreadDeg) * (Math.PI / 180)
        // Center pivot near the right edge of the box
        const cx = 150
        const cy = 230
        const x = cx - Math.cos(angle) * radius
        const y = cy + Math.sin(angle) * radius
        const isActive = v.id === activeId

        return (
          <button
            key={v.id + i}
            onClick={() => onSelect(v)}
            aria-label={`Select ${v.name} colorway`}
            aria-pressed={isActive}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-xl bg-card ring-1 transition-all duration-300 ${
                isActive
                  ? "scale-110 ring-2 ring-primary shadow-[0_8px_24px_-6px_rgba(249,115,22,0.6)]"
                  : "ring-border hover:scale-105 hover:ring-foreground/30"
              }`}
            >
              <Image
                src={v.image || "/placeholder.svg"}
                alt={v.name}
                width={56}
                height={56}
                className="h-12 w-12 -rotate-12 object-contain"
              />
            </span>
          </button>
        )
      })}
    </div>
  )
}
