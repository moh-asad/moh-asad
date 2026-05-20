import { User, UserCheck, Shield, Crown, Eye, Pencil, Lock } from "lucide-react"

const roles = [
  {
    icon: User,
    title: "Employee",
    color: "from-slate-500 to-slate-600",
    permissions: [
      "View personal dashboard",
      "Check-in/out attendance",
      "Apply for leave",
      "View payslips",
      "Access personal documents"
    ]
  },
  {
    icon: UserCheck,
    title: "HR Manager",
    color: "from-[#0446A5] to-[#0446A5]/80",
    permissions: [
      "Manage employee records",
      "Approve/reject leaves",
      "Process payroll",
      "Generate reports",
      "Monitor attendance"
    ]
  },
  {
    icon: Shield,
    title: "Admin",
    color: "from-[#0446A5] to-[#0446A5]/80",
    permissions: [
      "User & role management",
      "Permission configuration",
      "Company policy control",
      "Telex approvals",
      "System settings"
    ]
  },
  {
    icon: Crown,
    title: "Super Admin",
    color: "from-[#D10505] to-[#D10505]/80",
    permissions: [
      "Tenant management",
      "Multi-org oversight",
      "Accept/reject tenants",
      "Platform configuration",
      "Full system access"
    ]
  }
]

export function RolesSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            <span>Role-Based Experience</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Tailored Access for{" "}
            <span className="text-[#0446A5]">Every Role</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Each user sees only what they need. Granular permissions ensure security while maintaining productivity.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => (
            <div 
              key={index}
              className="relative group"
            >
              {/* Card */}
              <div className="h-full p-6 rounded-2xl border border-border bg-white hover:shadow-xl transition-shadow duration-300">
                {/* Header */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <role.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-4">{role.title}</h3>
                
                {/* Permissions */}
                <ul className="space-y-2">
                  {role.permissions.map((permission, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0446A5] mt-1.5 flex-shrink-0" />
                      <span>{permission}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Permission Legend */}
        <div className="mt-12 p-6 rounded-2xl bg-muted/50 border border-border">
          <h4 className="font-semibold text-foreground mb-4 text-center">Permission Levels Explained</h4>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-border">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                <Lock className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <p className="font-medium text-foreground">NONE</p>
                <p className="text-xs text-muted-foreground">Hidden access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-border">
              <div className="w-10 h-10 rounded-lg bg-[#0446A5]/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#0446A5]" />
              </div>
              <div>
                <p className="font-medium text-foreground">READ</p>
                <p className="text-xs text-muted-foreground">View-only access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-border">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Pencil className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-foreground">WRITE</p>
                <p className="text-xs text-muted-foreground">Full CRUD access</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
