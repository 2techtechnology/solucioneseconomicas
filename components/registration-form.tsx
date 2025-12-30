"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { toast } = useToast()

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Solicitud enviada",
      description: "Nos pondremos en contacto contigo a la brevedad.",
    })

    setIsSubmitting(false)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <section ref={sectionRef} id="solicitud" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute right-1/4 top-1/4 h-72 w-72 rounded-full bg-accent/5 blur-3xl animate-float delay-200" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl">
          <div className={`mb-8 text-center ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
              Solicitud de Cliente Nuevo
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Completá el formulario y te contactaremos para procesar tu crédito.
            </p>
          </div>

          <Card
            className={`border-2 shadow-xl transition-all duration-500 hover:shadow-2xl ${isVisible ? "animate-scale-in delay-200" : "opacity-0"}`}
          >
            <CardHeader className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
              <CardTitle className="text-2xl">Datos del Solicitante</CardTitle>
              <CardDescription>Todos los campos son obligatorios</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2 group">
                    <Label htmlFor="nombre" className="group-hover:text-primary transition-colors">
                      Nombre
                    </Label>
                    <Input
                      id="nombre"
                      name="nombre"
                      placeholder="Tu nombre"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="apellido" className="group-hover:text-primary transition-colors">
                      Apellido
                    </Label>
                    <Input
                      id="apellido"
                      name="apellido"
                      placeholder="Tu apellido"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2 group">
                    <Label htmlFor="cuit" className="group-hover:text-primary transition-colors">
                      CUIT/CUIL
                    </Label>
                    <Input
                      id="cuit"
                      name="cuit"
                      placeholder="20-12345678-9"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="condicion-iva" className="group-hover:text-primary transition-colors">
                      Condición ante IVA
                    </Label>
                    <Select name="condicion-iva" required className="transition-all focus:scale-[1.02]">
                      <SelectTrigger id="condicion-iva">
                        <SelectValue placeholder="Seleccioná una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monotributista">Monotributista</SelectItem>
                        <SelectItem value="responsable-inscripto">Responsable Inscripto</SelectItem>
                        <SelectItem value="exento">Exento</SelectItem>
                        <SelectItem value="consumidor-final">Consumidor Final</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2 group">
                    <Label htmlFor="email" className="group-hover:text-primary transition-colors">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="tucorreo@ejemplo.com"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="telefono" className="group-hover:text-primary transition-colors">
                      Teléfono
                    </Label>
                    <Input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      placeholder="+54 9 11 1234-5678"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2 group">
                    <Label htmlFor="fecha-nacimiento" className="group-hover:text-primary transition-colors">
                      Fecha de Nacimiento
                    </Label>
                    <Input
                      id="fecha-nacimiento"
                      name="fecha-nacimiento"
                      type="date"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="tipo-comercio" className="group-hover:text-primary transition-colors">
                      Tipo de Comercio
                    </Label>
                    <Select name="tipo-comercio" required className="transition-all focus:scale-[1.02]">
                      <SelectTrigger id="tipo-comercio">
                        <SelectValue placeholder="Seleccioná tu rubro" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="almacen">Almacén</SelectItem>
                        <SelectItem value="kiosco">Kiosco</SelectItem>
                        <SelectItem value="panaderia">Panadería</SelectItem>
                        <SelectItem value="verduleria">Verdulería</SelectItem>
                        <SelectItem value="carniceria">Carnicería</SelectItem>
                        <SelectItem value="ferreteria">Ferretería</SelectItem>
                        <SelectItem value="indumentaria">Indumentaria</SelectItem>
                        <SelectItem value="bazar">Bazar</SelectItem>
                        <SelectItem value="electronica">Electrónica</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="domicilio-comercial" className="group-hover:text-primary transition-colors">
                    Domicilio Comercial
                  </Label>
                  <Input
                    id="domicilio-comercial"
                    name="domicilio-comercial"
                    placeholder="Calle 123"
                    required
                    className="transition-all focus:scale-[1.02]"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2 group">
                    <Label htmlFor="barrio" className="group-hover:text-primary transition-colors">
                      Barrio
                    </Label>
                    <Input
                      id="barrio"
                      name="barrio"
                      placeholder="Nombre del barrio"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="localidad" className="group-hover:text-primary transition-colors">
                      Localidad
                    </Label>
                    <Input
                      id="localidad"
                      name="localidad"
                      placeholder="Ciudad/Localidad"
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="entre-calles" className="group-hover:text-primary transition-colors">
                    Entre Qué Calles Queda
                  </Label>
                  <Input
                    id="entre-calles"
                    name="entre-calles"
                    placeholder="Entre Calle A y Calle B"
                    required
                    className="transition-all focus:scale-[1.02]"
                  />
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="monto-solicitado" className="group-hover:text-primary transition-colors">
                    Monto Solicitado
                  </Label>
                  <Input
                    id="monto-solicitado"
                    name="monto-solicitado"
                    type="number"
                    placeholder="50000"
                    min="0"
                    step="1000"
                    required
                    className="transition-all focus:scale-[1.02]"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2 group">
                    <Label htmlFor="plan-diario" className="group-hover:text-primary transition-colors">
                      Plan Diario
                    </Label>
                    <Select name="plan-diario" className="transition-all focus:scale-[1.02]">
                      <SelectTrigger id="plan-diario">
                        <SelectValue placeholder="Seleccioná si te interesa" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="si">Sí, me interesa</SelectItem>
                        <SelectItem value="no">No, gracias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="plan-semanal" className="group-hover:text-primary transition-colors">
                      Plan Semanal
                    </Label>
                    <Select name="plan-semanal" className="transition-all focus:scale-[1.02]">
                      <SelectTrigger id="plan-semanal">
                        <SelectValue placeholder="Seleccioná si te interesa" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="si">Sí, me interesa</SelectItem>
                        <SelectItem value="no">No, gracias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="comentarios" className="group-hover:text-primary transition-colors">
                    Comentarios Adicionales (opcional)
                  </Label>
                  <Textarea
                    id="comentarios"
                    name="comentarios"
                    placeholder="¿Algo más que quieras contarnos sobre tu negocio?"
                    rows={4}
                    className="transition-all focus:scale-[1.02]"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full hover:scale-105 transition-all shadow-lg hover:shadow-xl"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    "Enviar Solicitud"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
