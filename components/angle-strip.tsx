"use client"

import Image from "next/image"
import { type AngleView } from "@/lib/product"

type Props = {
  views: AngleView[]
  activeId: string
  onSelect: (a: AngleView) => void
}

// Diagonal gradient accents echoing the reference imagery.
const accents = [
  "from-indigo-600 to-fuchsia-500",
  "from-violet-600 to-pink-500",
  "from-rose-500 to-orange-400",
  "from-sky-500 to-indigo-500",
  "from-fuchsia-600 to-rose-500",
  "from-amber-500 to-rose-500",
]

export function AngleStrip({ views, activeId, onSelect }: Props) {
  return (
    <div className="relative z-10 w-full pb-4">
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Every Angle
      </p>

      <div
        className="flex snap-x snap-mandatory items-stretch justify-start gap-3 overflow-x-auto px-1 pb-3 sm:justify-center sm:gap-4 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="listbox"
        aria-label="Shoe angle views"
      >
        {views.map((a, i) => {
          const isActive = a.id === activeId
          return (
            <button
              key={a.id}
              role="option"
              aria-selected={isActive}
              aria-label={`View ${a.label}`}
              onClick={() => onSelect(a)}
              className={`group relative flex shrink-0 snap-center flex-col items-center transition-transform duration-300 ${
                isActive ? "-translate-y-1" : "hover:-translate-y-1"
              }`}
            >
              {/* Diagonal gradient plane behind the thumbnail */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-1 top-3 h-16 -rotate-[18deg] rounded-md bg-gradient-to-r ${accents[i % accents.length]} transition-opacity duration-300 sm:h-20 ${
                  isActive ? "opacity-90" : "opacity-40 group-hover:opacity-75"
                }`}
              />
              <span
                className={`relative flex h-20 w-24 items-center justify-center rounded-xl bg-card/70 ring-1 backdrop-blur transition-all duration-300 sm:h-24 sm:w-28 ${
                  isActive
                    ? "ring-2 ring-primary shadow-[0_10px_28px_-8px_rgba(249,115,22,0.6)]"
                    : "ring-border group-hover:ring-foreground/30"
                }`}
              >
                <Image
                  src={a.image || "/placeholder.svg"}
                  alt={`${a.label} view`}
                  width={120}
                  height={90}
                  className="h-16 w-20 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-24"
                  style={{ transform: `rotate(${a.rotate / 2}deg)` }}
                />
              </span>
              <span
                className={`mt-2 text-[11px] font-semibold transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {a.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
