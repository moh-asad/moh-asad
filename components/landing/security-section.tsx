import { Shield, Lock, Eye, Pencil, CheckCircle, KeyRound, Fingerprint, Server } from "lucide-react"

const securityFeatures = [
  {
    icon: KeyRound,
    title: "Role-Based Access Control",
    description: "Granular permission management ensuring users access only what they need."
  },
  {
    icon: Fingerprint,
    title: "256-bit Encryption",
    description: "Enterprise-grade encryption for data at rest and in transit."
  },
  {
    icon: Server,
    title: "Secure Cloud Infrastructure",
    description: "Hosted on enterprise-grade cloud infrastructure with 99.9% uptime SLA."
  },
  {
    icon: Shield,
    title: "Compliance Ready",
    description: "Built to meet industry compliance standards and audit requirements."
  }
]

const permissionLevels = [
  {
    level: "NONE",
    icon: Lock,
    color: "bg-slate-100 text-slate-500",
    borderColor: "border-slate-200",
    description: "Hidden Access",
    details: "Module or feature is completely hidden from the user. No visibility or access to related data.",
    example: "HR salary data hidden from regular employees"
  },
  {
    level: "READ",
    icon: Eye,
    color: "bg-[#0446A5]/10 text-[#0446A5]",
    borderColor: "border-[#0446A5]/30",
    description: "View-Only Access",
    details: "User can view and read data but cannot make any modifications or create new records.",
    example: "Manager viewing team attendance reports"
  },
  {
    level: "WRITE",
    icon: Pencil,
    color: "bg-green-100 text-green-600",
    borderColor: "border-green-300",
    description: "Full CRUD Access",
    details: "Complete access to create, read, update, and delete records within the permitted scope.",
    example: "HR admin managing employee records"
  }
]

export function SecuritySection() {
  return (
    <section id="security" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            <span>Security & Permissions</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Enterprise-Grade{" "}
            <span className="text-[#0446A5]">Security</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Built with security-first architecture to protect your sensitive business data and ensure compliance.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {securityFeatures.map((feature, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl bg-gradient-to-br from-[#0446A5]/5 to-transparent border border-[#0446A5]/10"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0446A5] flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Permission Matrix */}
        <div className="bg-muted/50 rounded-2xl p-8 lg:p-12 border border-border">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-foreground mb-2">Permission Matrix</h3>
            <p className="text-muted-foreground">Three-tier permission system for granular access control</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {permissionLevels.map((permission, index) => (
              <div 
                key={index}
                className={`relative p-6 rounded-2xl bg-white border-2 ${permission.borderColor} transition-all hover:shadow-lg`}
              >
                {/* Badge */}
                <div className="absolute -top-3 left-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${permission.color}`}>
                    {permission.level}
                  </span>
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${permission.color} flex items-center justify-center mb-4 mt-2`}>
                  <permission.icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h4 className="text-lg font-bold text-foreground mb-2">{permission.description}</h4>
                <p className="text-sm text-muted-foreground mb-4">{permission.details}</p>

                {/* Example */}
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Example: </span>
                    {permission.example}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="mt-10 pt-8 border-t border-border">
            <div className="flex flex-wrap justify-center gap-6">
              {[
                "SOC 2 Compliant",
                "GDPR Ready",
                "ISO 27001",
                "256-bit SSL"
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
