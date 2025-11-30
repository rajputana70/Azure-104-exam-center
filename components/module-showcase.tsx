"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShieldAlert, Database, Cpu, Network, Activity } from "lucide-react"

const modules = [
  {
    icon: ShieldAlert,
    number: "1",
    title: "Manage Azure Identities & Governance",
    description: "Master Azure AD, RBAC, policies, and compliance",
    color: "text-primary",
  },
  {
    icon: Database,
    number: "2",
    title: "Implement & Manage Storage",
    description: "Storage accounts, databases, and data protection",
    color: "text-accent",
  },
  {
    icon: Cpu,
    number: "3",
    title: "Deploy & Manage Compute Resources",
    description: "VMs, containers, app services, and scaling",
    color: "text-primary",
  },
  {
    icon: Network,
    number: "4",
    title: "Configure & Manage Virtual Networks",
    description: "VNets, NSGs, load balancers, and connectivity",
    color: "text-accent",
  },
  {
    icon: Activity,
    number: "5",
    title: "Monitor & Maintain Azure Resources",
    description: "Monitoring, backups, updates, and maintenance",
    color: "text-primary",
  },
]

export default function ModuleShowcase() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">AZ-104 Exam Modules</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Master each domain with comprehensive lessons and practice questions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <Link key={index} href={`/learn?module=${module.number}`} className="group">
              <div className="bg-card rounded-lg p-8 border border-border/40 hover:border-primary/50 transition-all hover:shadow-lg h-full flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div className={`${module.color}`}>
                    <module.icon className="w-8 h-8" />
                  </div>
                  <span className="text-4xl font-bold text-muted-foreground group-hover:text-primary transition">
                    {module.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition">{module.title}</h3>
                <p className="text-foreground/70 text-sm flex-grow">{module.description}</p>
                <Button variant="ghost" className="w-full mt-4 justify-start text-primary hover:text-primary/80">
                  Learn Module →
                </Button>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/learn">Explore All Modules</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
