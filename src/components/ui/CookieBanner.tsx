"use client"

import * as React from "react"
import { Cookie } from "lucide-react"
import { Button } from "./Button"

export function CookieBanner() {
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem("sorikyo-cookie-consent")
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem("sorikyo-cookie-consent", "true")
    setIsVisible(false)
  }

  const handleDecline = () => {
    localStorage.setItem("sorikyo-cookie-consent", "false")
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom-full border-t bg-background/95 p-4 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md sm:rounded-xl sm:border sm:p-6">
      <div className="flex items-start gap-4">
        <div className="rounded-full bg-primary/10 p-2 text-primary">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="flex-1 space-y-1 text-sm">
          <p className="font-semibold">Privacy & Cookies</p>
          <p className="text-muted-foreground">
            We use cookies to analyze web traffic and improve your experience. 
            By acknowledging, you agree to our privacy policy.
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" size="sm" onClick={handleDecline}>
          Decline Optional
        </Button>
        <Button variant="default" size="sm" onClick={handleAccept}>
          Accept All
        </Button>
      </div>
    </div>
  )
}
