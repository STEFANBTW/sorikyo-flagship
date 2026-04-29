import * as React from "react"
import { cn, formatCurrency } from "@/lib/utils"
import { Button } from "./Button"
import { Badge } from "./Badge"
import { Check } from "lucide-react"

interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tier: {
    name: string
    price: number
    currency: string
    features: string[]
    recommended?: boolean
  }
  onSelect?: () => void
}

export function PricingCard({ tier, className, onSelect, ...props }: PricingCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md",
        tier.recommended ? "border-primary shadow-primary/20" : "border-border",
        className
      )}
      {...props}
    >
      {tier.recommended && (
        <Badge
          variant="default"
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs uppercase tracking-wider"
        >
          Most Popular
        </Badge>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold">{tier.name}</h3>
        <div className="mt-4 flex items-baseline text-4xl font-extrabold">
          {formatCurrency(tier.price, tier.currency)}
          <span className="ml-1 text-xl font-medium text-muted-foreground">/mo</span>
        </div>
      </div>

      <ul className="mb-8 flex-1 space-y-4">
        {tier.features.map((feature, i) => (
          <li key={i} className="flex items-start">
            <Check className="mr-3 h-5 w-5 shrink-0 text-primary" />
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={tier.recommended ? "solar-eclipse" : "outline"}
        className="w-full"
        onClick={onSelect}
      >
        Get Started
      </Button>
    </div>
  )
}
