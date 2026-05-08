"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from "react"
import { fetchExchangeRates, convertFromNGN, formatCurrency, ExchangeRates } from "@/lib/currency"

interface CurrencyContextType {
  currency: string
  setCurrency: (code: string) => void
  rates: ExchangeRates | null
  ratesLoading: boolean
  convertFromNGN: (amountNGN: number) => number
  formatPrice: (amountNGN: number) => string
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: "NGN",
  setCurrency: () => {},
  rates: null,
  ratesLoading: false,
  convertFromNGN: (n) => n,
  formatPrice: (n) => `₦${n.toLocaleString()}`,
})

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState("NGN")
  const [rates, setRates] = useState<ExchangeRates | null>(null)
  const [ratesLoading, setRatesLoading] = useState(false)

  // Load saved preference from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("sorikyo_currency")
    if (saved) setCurrencyState(saved)
  }, [])

  // Fetch live rates on mount
  useEffect(() => {
    setRatesLoading(true)
    fetchExchangeRates().then((r) => {
      setRates(r)
      setRatesLoading(false)
    })
  }, [])

  const setCurrency = useCallback((code: string) => {
    setCurrencyState(code)
    localStorage.setItem("sorikyo_currency", code)
  }, [])

  const convert = useCallback(
    (amountNGN: number) => convertFromNGN(amountNGN, currency, rates),
    [currency, rates]
  )

  const formatPrice = useCallback(
    (amountNGN: number) => formatCurrency(convert(amountNGN), currency),
    [convert, currency]
  )

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rates,
        ratesLoading,
        convertFromNGN: convert,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
