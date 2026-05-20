import { 
  MapPin, 
  GitBranch, 
  FileCheck, 
  Send, 
  Bell, 
  Calculator, 
  CloudUpload, 
  Compass,
  ShieldCheck,
  CheckCircle
} from "lucide-react"

const advancedFeatures = [
  {
    icon: MapPin,
    title: "Geo/IP Attendance Verification",
    description: "Track attendance with GPS coordinates and IP address verification for location-based workforce management."
  },
  {
    icon: GitBranch,
    title: "Approval Workflows",
    description: "Multi-level approval chains for leaves, expenses, and administrative requests with audit trails."
  },
  {
    icon: FileCheck,
    title: "Cheque PDF Generation",
    description: "Automated cheque printing with customizable templates and batch processing capabilities."
  },
  {
    icon: Send,
    title: "Telex Transfer Approvals",
    description: "Secure bank transfer workflows with multi-signature authorization and compliance tracking."
  },
  {
    icon: Bell,
    title: "Expiry Alerts",
    description: "Automated notifications for expiring documents, licenses, assets, and certifications."
  },
  {
    icon: Calculator,
    title: "Payroll Calculation Engine",
    description: "Complex salary calculations with support for bonuses, deductions, overtime, and tax compliance."
  },
  {
    icon: CloudUpload,
    title: "S3 Document Storage",
    description: "Enterprise-grade file storage with versioning, access controls, and secure document sharing."
  },
  {
    icon: Compass,
    title: "Interactive Tour Guide",
    description: "Built-in onboarding tours that guide users through features and reduce training time."
  },
  {
    icon: ShieldCheck,
    title: "Error-Safe Interface",
    description: "Robust error boundaries and validation to ensure data integrity and prevent user mistakes."
  }
]

export function AdvancedFeaturesSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#0446A5]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Advanced Features</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Enterprise-Grade{" "}
            <span className="text-[#0446A5]">Capabilities</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Powerful features designed for complex enterprise requirements and compliance needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {advancedFeatures.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-white border border-border hover:border-[#0446A5]/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0446A5]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0446A5] transition-colors">
                  <feature.icon className="w-6 h-6 text-[#0446A5] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlight */}
        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-[#0446A5] text-white">
            <h3 className="text-xl font-bold mb-4">Protected Actions</h3>
            <p className="text-white/80 mb-6">
              Critical operations are protected with permission-based button visibility. 
              Users only see actions they&apos;re authorized to perform.
            </p>
            <ul className="space-y-2">
              {["Delete operations require WRITE permission", "Sensitive data requires explicit authorization", "Audit logs track all actions"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-white/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 rounded-2xl bg-muted border border-border">
            <h3 className="text-xl font-bold text-foreground mb-4">Multi-Tenant Architecture</h3>
            <p className="text-muted-foreground mb-6">
              Serve multiple organizations from a single deployment with complete data isolation 
              and customizable configurations per tenant.
            </p>
            <ul className="space-y-2">
              {["Isolated data per organization", "Custom branding per tenant", "Flexible subscription tiers"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-[#0446A5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
