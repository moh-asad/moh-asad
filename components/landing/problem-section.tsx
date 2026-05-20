import { AlertTriangle, FileX, Clock, Ban, FolderX, HardDrive, Lock } from "lucide-react"

const problems = [
  {
    icon: FileX,
    title: "Scattered Employee Records",
    description: "Critical HR data spread across spreadsheets, emails, and legacy systems."
  },
  {
    icon: Clock,
    title: "Manual Attendance Tracking",
    description: "Time-consuming punch cards and error-prone manual entries."
  },
  {
    icon: AlertTriangle,
    title: "Payroll Errors",
    description: "Calculation mistakes leading to compliance issues and employee dissatisfaction."
  },
  {
    icon: Ban,
    title: "Unorganized Banking Records",
    description: "Disconnected financial data causing reconciliation nightmares."
  },
  {
    icon: FolderX,
    title: "Expiring Documents & Licenses",
    description: "Missed renewals resulting in legal penalties and operational disruptions."
  },
  {
    icon: HardDrive,
    title: "Weak Asset & IT Tracking",
    description: "No visibility into hardware, software licenses, and equipment lifecycle."
  },
  {
    icon: Lock,
    title: "Lack of Permission Control",
    description: "Security risks from uncontrolled data access across departments."
  }
]

export function ProblemSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D10505]/10 text-[#D10505] text-sm font-medium mb-4">
            <AlertTriangle className="w-4 h-4" />
            <span>The Challenge</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Managing a Business Shouldn&apos;t Be{" "}
            <span className="text-[#D10505]">This Hard</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Most enterprises struggle with disconnected systems, manual processes, and data silos 
            that slow down operations and increase errors.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="group p-5 rounded-xl border border-border bg-white hover:border-[#D10505]/30 hover:shadow-lg hover:shadow-[#D10505]/5 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-[#D10505]/10 flex items-center justify-center mb-4 group-hover:bg-[#D10505]/20 transition-colors">
                <problem.icon className="w-5 h-5 text-[#D10505]" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
