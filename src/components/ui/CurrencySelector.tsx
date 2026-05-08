"use client"

import { CURRENCIES } from "@/lib/currency"
import { useCurrency } from "@/lib/context/CurrencyContext"
import { ChevronDown, Loader2 } from "lucide-react"
import { useState, useRef, useEffect } from "react"

export function CurrencySelector({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency, ratesLoading } = useCurrency()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const ref = useRef<HTMLDivElement>(null)

  const selected = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0]
  const filtered = CURRENCIES.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  )

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        setSearch("")
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 rounded-lg border border-border bg-brand-navy/50 text-brand-ghost hover:border-brand-sky/40 transition-colors ${
          compact ? "px-2 py-1.5 text-xs" : "px-3 py-2 text-sm"
        }`}
        aria-label="Select currency"
      >
        {ratesLoading ? (
          <Loader2 className="w-3 h-3 animate-spin text-brand-muted" />
        ) : (
          <span>{selected.flag}</span>
        )}
        <span className="font-medium">{selected.code}</span>
        <ChevronDown
          className={`w-3 h-3 text-brand-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-border bg-zinc-950 shadow-2xl shadow-black/40 z-50 overflow-hidden">
          {/* Search */}
          <div className="p-2 border-b border-border">
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search currency..."
              className="w-full bg-brand-navy/50 border border-border rounded-lg px-3 py-2 text-xs text-brand-ghost focus:outline-none focus:border-brand-sky placeholder-brand-muted"
            />
          </div>

          {/* Currency List */}
          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-6 text-xs text-brand-muted text-center">No currencies found</div>
            ) : (
              filtered.map((c) => (
                <button
                  key={c.code}
                  onClick={() => {
                    setCurrency(c.code)
                    setOpen(false)
                    setSearch("")
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left hover:bg-white/5 transition-colors ${
                    c.code === currency ? "text-brand-sky bg-brand-sky/5" : "text-brand-ghost"
                  }`}
                >
                  <span className="text-base">{c.flag}</span>
                  <div className="flex-1 min-w-0">
                    <span className="font-medium block">{c.code}</span>
                    <span className="text-xs text-brand-muted truncate block">{c.name}</span>
                  </div>
                  <span className="text-brand-muted text-xs shrink-0">{c.symbol}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
