import { CheckCircle, ArrowRight, Zap, Target, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "Unified platform for all business operations",
  "Real-time visibility across departments",
  "Automated workflows and approvals",
  "Enterprise-grade security and compliance",
  "Multi-tenant architecture for scalability",
  "Intuitive interface with guided tours"
]

export function SolutionSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#0446A5]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative bg-gradient-to-br from-[#0446A5] to-[#0446A5]/80 rounded-2xl p-8 lg:p-10">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#D10505]/20 rounded-full blur-xl" />
              
              {/* Command Center Visual */}
              <div className="relative">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Command Center</h3>
                  <p className="text-white/80">One platform. Complete control.</p>
                </div>

                {/* Connected Modules */}
                <div className="grid grid-cols-3 gap-3">
                  {["HR", "Finance", "Assets", "IT", "Admin", "Reports"].map((module, i) => (
                    <div 
                      key={i}
                      className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20"
                    >
                      <p className="text-white font-medium text-sm">{module}</p>
                    </div>
                  ))}
                </div>

                {/* Connection Lines */}
                <div className="absolute inset-0 pointer-events-none">
                  <svg className="w-full h-full" viewBox="0 0 300 200" fill="none">
                    <circle cx="150" cy="50" r="40" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="4 4"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">90% Faster</p>
                  <p className="text-xs text-muted-foreground">Process efficiency</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>The Solution</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
              Your Centralized{" "}
              <span className="text-[#0446A5]">Command Center</span>{" "}
              for Business Operations
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              CBS brings together every aspect of your enterprise into one powerful, 
              intuitive platform. No more switching between tools or dealing with data silos.
            </p>

            {/* Benefits List */}
            <ul className="space-y-3 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#0446A5] mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button 
              size="lg" 
              className="bg-[#0446A5] hover:bg-[#0446A5]/90 text-white shadow-lg shadow-[#0446A5]/30 h-12 px-8"
            >
              See How It Works
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
