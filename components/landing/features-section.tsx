import { 
  Users, 
  Clock, 
  Banknote, 
  FileText, 
  Building2, 
  Monitor, 
  Settings, 
  Crown,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"

const modules = [
  {
    icon: Users,
    title: "HR & Payroll",
    description: "Complete employee lifecycle management with automated payroll processing, bonuses, incentives, and payslip generation.",
    color: "bg-[#0446A5]"
  },
  {
    icon: Clock,
    title: "Attendance & Leave",
    description: "GPS and IP-based attendance tracking with leave management, balance tracking, and approval workflows.",
    color: "bg-[#0446A5]"
  },
  {
    icon: Banknote,
    title: "Banking & Finance",
    description: "Banking analytics, cheque printing, telex transfers, cash flow forecasting, and financial statements.",
    color: "bg-[#0446A5]"
  },
  {
    icon: FileText,
    title: "Company Documents",
    description: "Centralized document management for legal papers, audit reports, ISO certifications, and license tracking.",
    color: "bg-[#0446A5]"
  },
  {
    icon: Building2,
    title: "Assets Management",
    description: "Track land, buildings, vehicles, equipment with dual-currency valuation and maintenance alerts.",
    color: "bg-[#0446A5]"
  },
  {
    icon: Monitor,
    title: "IT Management",
    description: "Hardware, software licenses, network equipment, IT support tickets, and SIM management.",
    color: "bg-[#0446A5]"
  },
  {
    icon: Settings,
    title: "Admin & Permissions",
    description: "User and role management with granular permission matrix and company policy controls.",
    color: "bg-[#0446A5]"
  },
  {
    icon: Crown,
    title: "Tenant Management",
    description: "Multi-tenant architecture with tenant onboarding, approval workflows, and organization controls.",
    color: "bg-[#D10505]"
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-4">
            <Settings className="w-4 h-4" />
            <span>Core Modules</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Everything You Need to{" "}
            <span className="text-[#0446A5]">Run Your Business</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Eight powerful modules designed to streamline every aspect of your enterprise operations.
          </p>
        </div>

        {/* Module Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {modules.map((module, index) => (
            <div 
              key={index}
              className="group relative p-6 rounded-2xl border border-border bg-white hover:border-[#0446A5]/30 hover:shadow-xl hover:shadow-[#0446A5]/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${module.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <module.icon className="w-6 h-6 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="font-semibold text-foreground text-lg mb-2">{module.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{module.description}</p>
              
              {/* Learn More Link */}
              <div className="flex items-center text-[#0446A5] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>

              {/* Hover Gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0446A5]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            variant="outline"
            className="border-[#0446A5]/30 text-[#0446A5] hover:bg-[#0446A5]/5 h-12 px-8"
          >
            View All Modules
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
