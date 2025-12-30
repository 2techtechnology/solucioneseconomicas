import { Card, CardContent } from "@/components/ui/card"
import { Instagram } from "lucide-react"

export function InstagramSection() {
  // Example Instagram post/reel URLs - replace with actual URLs
  const instagramPosts = [
    "https://www.instagram.com/p/example1/",
    "https://www.instagram.com/p/example2/",
    "https://www.instagram.com/p/example3/",
  ]

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Instagram className="h-8 w-8 text-accent" />
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
              Seguinos en Instagram
            </h2>
          </div>
          <p className="text-lg text-muted-foreground text-pretty">
            Enterate de todas nuestras novedades, promociones y consejos financieros.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {instagramPosts.map((postUrl, index) => (
            <Card key={index} className="overflow-hidden border-none bg-card transition-all hover:shadow-xl">
              <CardContent className="p-0">
                <a
                  href={postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-square w-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20"
                >
                  <div className="flex h-full w-full items-center justify-center">
                    <Instagram className="h-16 w-16 text-muted-foreground" />
                  </div>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://www.instagram.com/solucioneseconomicas/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-lg font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            <Instagram className="h-5 w-5" />
            @solucioneseconomicas
          </a>
        </div>
      </div>
    </section>
  )
}
