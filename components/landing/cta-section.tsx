import { ArrowRight, Sparkles, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0446A5] via-[#0446A5] to-[#0446A5]/90 p-8 lg:p-16">
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D10505]/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
              <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.5" strokeDasharray="4 4"/>
                <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="0.5" strokeDasharray="4 4"/>
                <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.5" strokeDasharray="4 4"/>
              </svg>
            </div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              <span>Transform Your Business Operations</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Simplify Business Operations with{" "}
              <span className="relative inline-block">
                CBS
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 12" fill="none">
                  <path d="M2 8C30 2 70 2 98 8" stroke="#D10505" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>

            {/* Subheadline */}
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto text-pretty">
              Join enterprises that have transformed their operations with our all-in-one 
              management platform. Get started today with a personalized demo.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {[
                "No credit card required",
                "Free 14-day trial",
                "Full feature access"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 text-white/90 text-sm">
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-[#0446A5] hover:bg-white/90 shadow-lg h-14 px-8 text-base font-semibold"
              >
                Request a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 h-14 px-8 text-base"
              >
                View All Modules
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
