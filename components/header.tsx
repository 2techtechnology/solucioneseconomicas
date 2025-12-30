"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "border-border/80 bg-background/80 backdrop-blur-lg shadow-md"
          : "border-border/40 bg-background/95 backdrop-blur"
      } supports-[backdrop-filter]:bg-background/60`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group transition-all hover:scale-105">
          <Image
            src="/logo.png"
            alt="Soluciones Económicas"
            width={40}
            height={40}
            className="h-10 w-10 transition-transform group-hover:rotate-12"
          />
          <span className="hidden font-bold text-foreground sm:inline-block">Soluciones Económicas</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="#planes"
            className="text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:scale-110 relative group"
          >
            Planes
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full" />
          </Link>
          <Link
            href="#contacto"
            className="text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:scale-110 relative group"
          >
            Contacto
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full" />
          </Link>
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground hover:scale-110 hover:shadow-lg hover:shadow-primary/50 transition-all"
          >
            <Link href="#solicitud">Solicitar Ahora</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
