"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Clock, Shield } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-12 sm:py-20 md:py-28"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-secondary/10 blur-3xl animate-float delay-300" />
        <div className="absolute left-1/2 bottom-0 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl animate-float delay-500" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className={`flex flex-col gap-6 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary self-start backdrop-blur-sm border border-primary/20 hover:bg-primary/20 transition-all hover:scale-105">
              <TrendingUp className="h-4 w-4" />
              Créditos rápidos y flexibles
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tighter text-balance sm:text-5xl md:text-6xl lg:text-7xl">
              Tu solución financiera{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-glow">
                al alcance
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty sm:text-xl">
              Créditos para comerciantes con planes diarios y semanales. Tasa fija del 1.8% semanal. Sin requisitos
              complicados.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:scale-105 hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                <Link href="#solicitud">
                  Solicitar Crédito
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="hover:scale-105 hover:bg-primary/5 hover:border-primary/50 transition-all bg-transparent"
              >
                <Link href="#planes">Ver Planes</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 hover:scale-105 transition-transform">
                <Clock className="h-5 w-5 text-secondary" />
                <span className="text-sm text-muted-foreground">Aprobación rápida</span>
              </div>
              <div className="flex items-center gap-2 hover:scale-105 transition-transform">
                <Shield className="h-5 w-5 text-secondary" />
                <span className="text-sm text-muted-foreground">100% seguro</span>
              </div>
            </div>
          </div>

          <div
            className={`relative flex justify-center lg:justify-end ${isVisible ? "animate-slide-in-right delay-200" : "opacity-0"}`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-secondary/30 to-accent/30 blur-3xl animate-glow" />
              <div className="relative animate-float">
                <Image
                  src="/logo.png"
                  alt="Soluciones Económicas Logo"
                  width={500}
                  height={500}
                  className="relative z-10 h-auto w-full max-w-md drop-shadow-2xl transition-transform hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
