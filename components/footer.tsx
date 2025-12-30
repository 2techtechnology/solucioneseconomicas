import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="Soluciones Económicas" width={40} height={40} className="h-10 w-10" />
              <span className="font-bold text-foreground">Soluciones Económicas</span>
            </Link>
            <p className="text-sm text-muted-foreground text-pretty">
              Tu aliado financiero para el crecimiento de tu negocio. Créditos rápidos y flexibles.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#planes" className="text-muted-foreground hover:text-foreground transition-colors">
                  Planes
                </Link>
              </li>
              <li>
                <Link href="#solicitud" className="text-muted-foreground hover:text-foreground transition-colors">
                  Solicitar Crédito
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contacto</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="tel:+5491112345678"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +54 9 11 1234-5678
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@solucioneseconomicas.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  info@solucioneseconomicas.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Buenos Aires, Argentina</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Redes Sociales</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/solucioneseconomicas/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition-all hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Soluciones Económicas. Todos los derechos reservados.
            </p>
            <div className="flex gap-4 text-sm">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Términos y Condiciones
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Política de Privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
