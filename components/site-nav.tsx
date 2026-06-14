"use client"

import { Search, ShoppingBag, LayoutGrid } from "lucide-react"

const links = ["Home", "Offers", "Collections", "Contact"]

export function SiteNav() {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 px-6 py-6 md:px-10 lg:px-14">
      {/* Logo */}
      <div className="flex flex-col leading-none">
        <span className="text-2xl font-extrabold tracking-tight text-foreground">QMC</span>
        <span className="mt-1 text-[11px] font-medium tracking-wide text-muted-foreground">
          Quality Men&apos;s Clothing
        </span>
      </div>

      {/* Center nav */}
      <nav className="hidden items-center gap-8 md:flex">
        {links.map((link, i) => (
          <a
            key={link}
            href="#"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              i === 0 ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        <label className="hidden items-center gap-2 rounded-full bg-card/80 px-4 py-2 ring-1 ring-border backdrop-blur sm:flex">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search"
            aria-label="Search products"
            className="w-28 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none lg:w-40"
          />
        </label>
        <button
          aria-label="Cart"
          className="rounded-lg p-2 text-foreground/80 transition-colors hover:bg-card hover:text-foreground"
        >
          <ShoppingBag className="h-5 w-5" />
        </button>
        <button
          aria-label="Menu"
          className="rounded-lg bg-primary p-2 text-primary-foreground transition-transform hover:scale-105"
        >
          <LayoutGrid className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
