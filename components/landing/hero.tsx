"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, CheckCircle, Users, Clock, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#0446A5]/5 to-transparent" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#0446A5]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#D10505]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Enterprise-Grade Security</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight text-balance">
              Complete Business
              <span className="text-[#0446A5]"> Management</span>
              <span className="relative inline-block ml-2">
                Platform
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8.5C50 2 150 2 198 8.5" stroke="#D10505" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              CBS is an all-in-one enterprise management platform that unifies HR, payroll, attendance, 
              banking, assets, IT, and admin operations into a single powerful system.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Button 
                size="lg" 
                className="bg-[#0446A5] hover:bg-[#0446A5]/90 text-white shadow-lg shadow-[#0446A5]/30 h-12 px-8 text-base"
              >
                Request a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#0446A5]/30 text-[#0446A5] hover:bg-[#0446A5]/5 h-12 px-8 text-base"
              >
                <Play className="mr-2 w-5 h-5" />
                Explore Features
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-border/50">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#0446A5]/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#0446A5]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">10+</p>
                  <p className="text-sm text-muted-foreground">Modules</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#0446A5]/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#0446A5]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">Real-Time</p>
                  <p className="text-sm text-muted-foreground">Monitoring</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#0446A5]/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#0446A5]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">RBAC</p>
                  <p className="text-sm text-muted-foreground">Access Control</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Preview */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#0446A5]/20 border border-border/50 bg-white">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#D10505]/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-green-400/60" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-white rounded-md px-3 py-1.5 text-xs text-muted-foreground border border-border">
                    app.crownbusiness.com/dashboard
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 bg-gradient-to-br from-white to-[#0446A5]/5">
                {/* Top KPIs */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                    <p className="text-xs text-muted-foreground mb-1">Employees</p>
                    <p className="text-xl font-bold text-foreground">2,458</p>
                    <p className="text-xs text-green-600 mt-1">+12% ↑</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                    <p className="text-xs text-muted-foreground mb-1">Present Today</p>
                    <p className="text-xl font-bold text-[#0446A5]">2,312</p>
                    <p className="text-xs text-muted-foreground mt-1">94.1%</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                    <p className="text-xs text-muted-foreground mb-1">Pending Leaves</p>
                    <p className="text-xl font-bold text-[#D10505]">23</p>
                    <p className="text-xs text-muted-foreground mt-1">Action needed</p>
                  </div>
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                    <p className="text-xs font-medium text-foreground mb-3">Attendance This Week</p>
                    <div className="flex items-end gap-1 h-16">
                      {[75, 88, 92, 85, 95, 78, 90].map((h, i) => (
                        <div 
                          key={i} 
                          className="flex-1 rounded-t bg-[#0446A5]" 
                          style={{ height: `${h}%`, opacity: 0.3 + (h / 100) * 0.7 }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-[10px] text-muted-foreground">Mon</span>
                      <span className="text-[10px] text-muted-foreground">Sun</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                    <p className="text-xs font-medium text-foreground mb-3">Leave Distribution</p>
                    <div className="flex items-center justify-center h-16">
                      <div className="relative w-16 h-16">
                        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#e2e8f0" strokeWidth="4"/>
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#0446A5" strokeWidth="4" strokeDasharray="60 40"/>
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#D10505" strokeWidth="4" strokeDasharray="15 85" strokeDashoffset="-60"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity List */}
                <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                  <p className="text-xs font-medium text-foreground mb-3">Recent Activity</p>
                  <div className="space-y-2">
                    {[
                      { action: "Leave approved", user: "John D.", time: "2m ago", status: "success" },
                      { action: "Check-in recorded", user: "Sarah M.", time: "5m ago", status: "info" },
                      { action: "Payroll processed", user: "System", time: "1h ago", status: "success" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <CheckCircle className={`w-3 h-3 ${item.status === 'success' ? 'text-green-500' : 'text-[#0446A5]'}`} />
                        <span className="text-foreground">{item.action}</span>
                        <span className="text-muted-foreground">• {item.user}</span>
                        <span className="ml-auto text-muted-foreground">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-3 shadow-lg border border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">System Status</p>
                  <p className="text-[10px] text-green-600">All systems operational</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-lg border border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#0446A5]/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#0446A5]" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">256-bit Encryption</p>
                  <p className="text-[10px] text-muted-foreground">Enterprise security</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
