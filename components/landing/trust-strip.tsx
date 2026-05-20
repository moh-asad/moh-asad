import { Shield, Clock, DollarSign, Layers } from "lucide-react"

const trustPoints = [
  {
    icon: Shield,
    title: "Role-Based Access",
    description: "Granular permission control"
  },
  {
    icon: Clock,
    title: "Real-Time Attendance",
    description: "GPS & IP verification"
  },
  {
    icon: DollarSign,
    title: "Payroll Automation",
    description: "Error-free processing"
  },
  {
    icon: Layers,
    title: "Multi-Module ERP",
    description: "Unified control center"
  }
]

export function TrustStrip() {
  return (
    <section className="py-8 border-y border-border/50 bg-gradient-to-r from-[#0446A5]/5 via-white to-[#0446A5]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustPoints.map((point, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#0446A5]/10 flex items-center justify-center flex-shrink-0">
                <point.icon className="w-6 h-6 text-[#0446A5]" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm lg:text-base">{point.title}</h3>
                <p className="text-xs lg:text-sm text-muted-foreground">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
