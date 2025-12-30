"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, TrendingUp, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

const plans = [
  {
    name: "Plan Diario",
    description: "Perfecto para comerciantes con ventas diarias",
    icon: Calendar,
    features: ["Pagos diarios", "Monto desde $50.000", "Tasa 1.8% semanal", "Flexibilidad de pago", "Sin garantías"],
    color: "from-primary to-primary/80",
  },
  {
    name: "Plan Semanal",
    description: "Ideal para comerciantes con ciclos semanales",
    icon: TrendingUp,
    features: ["Pagos semanales", "Monto desde $50.000", "Tasa 1.8% semanal", "Mayor comodidad", "Aprobación rápida"],
    color: "from-secondary to-secondary/80",
    popular: true,
  },
  {
    name: "Plan Personalizado",
    description: "Adaptado a las necesidades de tu negocio",
    icon: DollarSign,
    features: [
      "Monto flexible",
      "Plazo a convenir",
      "Tasa competitiva",
      "Asesoramiento personalizado",
      "Condiciones especiales",
    ],
    color: "from-accent to-accent/80",
  },
]

export function PlansSection() {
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

  return (
    <section id="planes" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-secondary/5 blur-3xl animate-float delay-200" />
        <div className="absolute left-0 bottom-1/4 h-72 w-72 rounded-full bg-accent/5 blur-3xl animate-float delay-400" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center animate-fade-in">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Planes acorde a tu bolsillo
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Elegí el plan que mejor se adapte a tu negocio. Todos con la misma tasa del 1.8% semanal.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <div
                key={index}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`${visibleCards[index] ? "animate-scale-in" : "opacity-0"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card
                  className={`group relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 ${
                    plan.popular ? "border-primary shadow-lg gradient-border" : "hover:border-primary/50"
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-secondary/0 to-accent/0 group-hover:from-primary/5 group-hover:via-secondary/5 group-hover:to-accent/5 transition-all duration-500" />

                  {plan.popular && (
                    <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg animate-pulse">
                      Más Popular
                    </div>
                  )}

                  <CardHeader className="relative">
                    <div
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${plan.color} shadow-md group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6 relative">
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-2 group-hover:translate-x-1 transition-transform"
                          style={{ transitionDelay: `${featureIndex * 50}ms` }}
                        >
                          <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary group-hover:scale-125 transition-transform" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      className="w-full group-hover:scale-105 transition-transform shadow-md hover:shadow-lg"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      <Link href="#solicitud">Solicitar Este Plan</Link>
                    </Button>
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
