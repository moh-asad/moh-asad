"use client"

import { useState } from "react"
import { 
  BarChart3, 
  Users, 
  Clock, 
  DollarSign, 
  FileText, 
  Activity,
  TrendingUp,
  TrendingDown,
  Bell
} from "lucide-react"

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <section id="modules" className="py-16 lg:py-24 bg-gradient-to-b from-[#0446A5]/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0446A5]/10 text-[#0446A5] text-sm font-medium mb-4">
            <BarChart3 className="w-4 h-4" />
            <span>Dashboard Preview</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Your Business at a{" "}
            <span className="text-[#0446A5]">Glance</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            A modern, intuitive dashboard that gives you complete visibility into all your operations.
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="relative max-w-5xl mx-auto">
          {/* Browser Frame */}
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#0446A5]/20 border border-border bg-white">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#D10505]/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white rounded-md px-3 py-1.5 text-xs text-muted-foreground border border-border flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  app.crownbusiness.com/dashboard
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex">
              {/* Sidebar */}
              <div className="w-48 border-r border-border bg-muted/30 p-4 hidden lg:block">
                <div className="space-y-1">
                  {[
                    { icon: BarChart3, label: "Dashboard", active: true },
                    { icon: Users, label: "Employees" },
                    { icon: Clock, label: "Attendance" },
                    { icon: DollarSign, label: "Payroll" },
                    { icon: FileText, label: "Documents" },
                  ].map((item, i) => (
                    <div 
                      key={i}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                        item.active 
                          ? "bg-[#0446A5] text-white" 
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6">
                {/* Tab Navigation */}
                <div className="flex items-center gap-2 mb-6">
                  {["overview", "attendance", "payroll", "analytics"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === tab
                          ? "bg-[#0446A5] text-white"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Total Employees", value: "2,458", change: "+12%", up: true, icon: Users },
                    { label: "Present Today", value: "2,312", change: "94.1%", up: true, icon: Clock },
                    { label: "Payroll Total", value: "$1.2M", change: "+8%", up: true, icon: DollarSign },
                    { label: "Pending Leaves", value: "23", change: "-5%", up: false, icon: FileText },
                  ].map((kpi, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-border shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">{kpi.label}</span>
                        <kpi.icon className="w-4 h-4 text-[#0446A5]" />
                      </div>
                      <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                      <div className={`flex items-center gap-1 mt-1 text-xs ${kpi.up ? "text-green-600" : "text-[#D10505]"}`}>
                        {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>{kpi.change}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-3 gap-4 mb-6">
                  {/* Attendance Chart */}
                  <div className="lg:col-span-2 bg-white rounded-xl p-4 border border-border shadow-sm">
                    <h3 className="font-medium text-foreground mb-4">Weekly Attendance Trend</h3>
                    <div className="h-40 flex items-end gap-2">
                      {[
                        { day: "Mon", value: 92, color: "#0446A5" },
                        { day: "Tue", value: 95, color: "#0446A5" },
                        { day: "Wed", value: 88, color: "#0446A5" },
                        { day: "Thu", value: 94, color: "#0446A5" },
                        { day: "Fri", value: 91, color: "#0446A5" },
                        { day: "Sat", value: 45, color: "#64748b" },
                        { day: "Sun", value: 0, color: "#64748b" },
                      ].map((bar, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                          <div 
                            className="w-full rounded-t-lg transition-all duration-500"
                            style={{ 
                              height: `${bar.value * 1.2}px`, 
                              backgroundColor: bar.color,
                              opacity: bar.value > 0 ? 0.3 + (bar.value / 100) * 0.7 : 0.1
                            }}
                          />
                          <span className="text-xs text-muted-foreground">{bar.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status Distribution */}
                  <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                    <h3 className="font-medium text-foreground mb-4">Leave Status</h3>
                    <div className="flex items-center justify-center h-32">
                      <div className="relative w-28 h-28">
                        <svg className="w-28 h-28 -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#e2e8f0" strokeWidth="4"/>
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#0446A5" strokeWidth="4" strokeDasharray="55 45"/>
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#D10505" strokeWidth="4" strokeDasharray="15 85" strokeDashoffset="-55"/>
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="10 90" strokeDashoffset="-70"/>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-lg font-bold text-foreground">156</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#0446A5]" />
                        <span className="text-xs text-muted-foreground">Approved</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#D10505]" />
                        <span className="text-xs text-muted-foreground">Rejected</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-xs text-muted-foreground">Pending</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity Log */}
                <div className="bg-white rounded-xl p-4 border border-border shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-foreground">Recent Activity</h3>
                    <Activity className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-3">
                    {[
                      { action: "Leave request approved", user: "John Doe", dept: "Marketing", time: "2 min ago", badge: "success" },
                      { action: "Payroll processed", user: "System", dept: "Finance", time: "15 min ago", badge: "info" },
                      { action: "New employee onboarded", user: "HR Team", dept: "HR", time: "1 hour ago", badge: "success" },
                      { action: "Document expiring soon", user: "System Alert", dept: "Compliance", time: "2 hours ago", badge: "warning" },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.badge === "success" ? "bg-green-500" :
                          activity.badge === "warning" ? "bg-amber-500" : "bg-[#0446A5]"
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-foreground">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">{activity.user} • {activity.dept}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-[#0446A5]/10 via-transparent to-[#0446A5]/10 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  )
}
