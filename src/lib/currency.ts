/**
 * Currency conversion utility.
 * Source of truth: NGN (Nigerian Naira).
 * Fetches live exchange rates from the Open Exchange Rates API (free tier).
 */

const RATES_API = "https://open.er-api.com/v6/latest/NGN"

export type SupportedCurrency = {
  code: string
  name: string
  symbol: string
  flag: string
}

export const CURRENCIES: SupportedCurrency[] = [
  { code: "NGN", name: "Nigerian Naira", symbol: "₦", flag: "🇳🇬" },
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "CAD", name: "Canadian Dollar", symbol: "CA$", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", flag: "🇨🇭" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪" },
  { code: "GHS", name: "Ghanaian Cedi", symbol: "₵", flag: "🇬🇭" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh", flag: "🇰🇪" },
  { code: "ZAR", name: "South African Rand", symbol: "R", flag: "🇿🇦" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
]

export type ExchangeRates = Record<string, number>

/**
 * Fetches live exchange rates from open.er-api.com (NGN base).
 * Returns null on failure so callers can use NGN fallback.
 */
export async function fetchExchangeRates(): Promise<ExchangeRates | null> {
  try {
    const res = await fetch(RATES_API, {
      next: { revalidate: 3600 }, // cache for 1 hour
    })
    if (!res.ok) return null
    const data = await res.json()
    if (data.result !== "success") return null
    return data.rates as ExchangeRates
  } catch {
    return null
  }
}

/**
 * Converts a price from NGN to the target currency using provided rates.
 */
export function convertFromNGN(
  amountNGN: number,
  targetCurrency: string,
  rates: ExchangeRates | null
): number {
  if (!rates || targetCurrency === "NGN") return amountNGN
  const rate = rates[targetCurrency]
  if (!rate) return amountNGN
  return amountNGN * rate
}

/**
 * Formats a number as a currency string.
 */
export function formatCurrency(amount: number, currencyCode: string): string {
  const currency = CURRENCIES.find((c) => c.code === currencyCode)
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: currencyCode === "JPY" ? 0 : 2,
    }).format(amount)
  } catch {
    // Fallback for currencies Intl doesn't know
    return `${currency?.symbol ?? currencyCode} ${amount.toLocaleString()}`
  }
}
