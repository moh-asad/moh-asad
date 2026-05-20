import { Header } from "@/components/landing/header"
import { HeroSection } from "@/components/landing/hero"
import { TrustStrip } from "@/components/landing/trust-strip"
import { ProblemSection } from "@/components/landing/problem-section"
import { SolutionSection } from "@/components/landing/solution-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { DashboardPreview } from "@/components/landing/dashboard-preview"
import { RolesSection } from "@/components/landing/roles-section"
import { AdvancedFeaturesSection } from "@/components/landing/advanced-features"
import { SecuritySection } from "@/components/landing/security-section"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <TrustStrip />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <DashboardPreview />
      <RolesSection />
      <AdvancedFeaturesSection />
      <SecuritySection />
      <CTASection />
      <Footer />
    </main>
  )
}
