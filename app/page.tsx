import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PlansSection } from "@/components/plans-section"
import { BenefitsSection } from "@/components/benefits-section"
import { RegistrationForm } from "@/components/registration-form"
import { ContactSection } from "@/components/contact-section"
import { InstagramSection } from "@/components/instagram-section"
import { Footer } from "@/components/footer"
import { FloatingContactButton } from "@/components/floating-contact-button"
import { Toaster } from "@/components/ui/toaster"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <PlansSection />
        <RegistrationForm />
        <InstagramSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingContactButton />
      <Toaster />
    </div>
  )
}
