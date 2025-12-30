"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Wallet, Users, Clock, Shield, TrendingUp, HeartHandshake } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  {
    icon: Wallet,
    title: "Crédito para Comerciantes",
    description: "Financiación específica para impulsar tu negocio",
  },
  {
    icon: Clock,
    title: "Aprobación Inmediata",
    description: "Respuesta rápida para que no pierdas oportunidades",
  },
  {
    icon: Shield,
    title: "100% Seguro",
    description: "Transparencia total en cada operación",
  },
  {
    icon: TrendingUp,
    title: "Tasa Competitiva",
    description: "1.8% semanal, sin sorpresas ni cargos ocultos",
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description: "Te acompañamos en cada paso del proceso",
  },
  {
    icon: HeartHandshake,
    title: "Sin Garantías",
    description: "Accesible para todos los comerciantes",
  },
]

export function BenefitsSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(benefits.length).fill(false))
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

  return (
    <section className="bg-muted/30 py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute right-1/4 bottom-1/3 h-96 w-96 rounded-full bg-secondary/5 blur-3xl animate-float delay-300" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center animate-fade-in">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Somos tu aliado financiero, comprometidos con el crecimiento de tu negocio.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`${visibleCards[index] ? "animate-scale-in" : "opacity-0"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card className="group border-none bg-card transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-105">
                  <CardContent className="flex flex-col items-center gap-4 p-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-secondary/0 to-accent/0 group-hover:from-primary/5 group-hover:via-secondary/5 group-hover:to-accent/5 transition-all duration-500" />

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-md group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    <h3 className="text-xl font-semibold relative group-hover:text-primary transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty relative">{benefit.description}</p>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
