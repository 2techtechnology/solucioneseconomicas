"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, MessageCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ContactSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              const newState = [...prev]
              newState[index] = true
              return newState
            })
          }
        },
        { threshold: 0.1 },
      )

      if (ref) {
        observer.observe(ref)
      }

      return observer
    })

    return () => {
      observers.forEach((observer, index) => {
        if (cardRefs.current[index]) {
          observer.disconnect()
        }
      })
    }
  }, [])

  const contactOptions = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Escribinos y te respondemos al instante",
      buttonText: "Enviar Mensaje",
      href: "https://wa.me/5491112345678",
      buttonClass: "bg-[#25D366] hover:bg-[#20BD5B] text-white",
      gradient: "from-secondary to-secondary/80",
    },
    {
      icon: Phone,
      title: "Teléfono",
      description: "Llamanos de Lunes a Viernes",
      buttonText: "+54 9 11 1234-5678",
      href: "tel:+5491112345678",
      buttonClass: "bg-transparent",
      gradient: "from-primary to-primary/80",
      variant: "outline" as const,
    },
    {
      icon: MapPin,
      title: "Visitanos",
      description: "Encontranos en nuestra oficina",
      buttonText: "Ver en Google Maps",
      href: "https://www.google.com/maps/search/?api=1&query=Buenos+Aires+Argentina",
      buttonClass: "bg-transparent",
      gradient: "from-accent to-accent/80",
      variant: "outline" as const,
    },
  ]

  return (
    <section id="contacto" className="bg-muted/30 py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 top-1/2 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl animate-float delay-400" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center animate-fade-in">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">Contactanos</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Estamos disponibles para responder todas tus consultas. Elegí el medio que prefieras.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-12">
          {contactOptions.map((option, index) => {
            const Icon = option.icon
            return (
              <div
                key={index}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`${visibleCards[index] ? "animate-slide-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <Card className="group border-none bg-card transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-105">
                  <CardContent className="flex flex-col items-center gap-4 p-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />

                    <div
                      className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${option.gradient} shadow-md group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold relative group-hover:text-primary transition-colors">
                      {option.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty relative">{option.description}</p>
                    <Button
                      asChild
                      className={`w-full relative group-hover:scale-105 transition-transform ${option.buttonClass}`}
                      variant={option.variant}
                    >
                      <a href={option.href} target="_blank" rel="noopener noreferrer">
                        {option.buttonText}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        <Card className="overflow-hidden border-none shadow-xl animate-slide-up delay-500 hover:shadow-2xl transition-all duration-300">
          <CardContent className="p-0">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52562.82078812034!2d-58.45!3d-34.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e11!2sBuenos%20Aires%2C%20Argentina!5e0!3m2!1ses!2sar!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Soluciones Económicas"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
