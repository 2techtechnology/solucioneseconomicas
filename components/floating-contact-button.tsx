"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FloatingContactButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        asChild
        size="lg"
        className="h-14 w-14 rounded-full bg-[#25D366] p-0 shadow-2xl hover:bg-[#20BD5B] hover:scale-110 transition-all duration-200 sm:h-16 sm:w-16 animate-pulse hover:animate-none group relative"
      >
        <a
          href="https://wa.me/5491112345678"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 blur-md group-hover:blur-lg transition-all animate-ping" />
          <MessageCircle className="h-7 w-7 text-white sm:h-8 sm:w-8 relative z-10 group-hover:scale-110 transition-transform" />
        </a>
      </Button>
    </div>
  )
}
