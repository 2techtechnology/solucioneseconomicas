import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Soluciones Económicas - Créditos y Planes Flexibles",
  description:
    "Tu solución financiera para comerciantes. Créditos rápidos con planes diarios y semanales al 1.8%. ¡Solicita ahora!",
  generator: "v0.app",
  applicationName: "Soluciones Económicas",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Soluciones Económicas",
  },
  formatDetection: {
    telephone: true,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      {
        url: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/icon-192.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#FF8C00",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
