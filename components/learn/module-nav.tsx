"use client"

import { ShieldAlert, Database, Cpu, Network, Activity } from "lucide-react"

const modules = [
  {
    id: "1",
    icon: ShieldAlert,
    title: "Manage Azure Identities & Governance",
    topics: 8,
  },
  {
    id: "2",
    icon: Database,
    title: "Implement & Manage Storage",
    topics: 7,
  },
  {
    id: "3",
    icon: Cpu,
    title: "Deploy & Manage Compute Resources",
    topics: 9,
  },
  {
    id: "4",
    icon: Network,
    title: "Configure & Manage Virtual Networks",
    topics: 8,
  },
  {
    id: "5",
    icon: Activity,
    title: "Monitor & Maintain Azure Resources",
    topics: 6,
  },
]

interface ModuleNavProps {
  selectedModule: string
  onSelectModule: (id: string) => void
}

export default function ModuleNav({ selectedModule, onSelectModule }: ModuleNavProps) {
  return (
    <div className="space-y-2">
      {modules.map((module) => (
        <button
          key={module.id}
          onClick={() => onSelectModule(module.id)}
          className={`w-full text-left p-4 rounded-lg border transition-all ${
            selectedModule === module.id
              ? "bg-primary/10 border-primary text-primary"
              : "bg-card border-border/40 hover:border-border text-foreground"
          }`}
        >
          <div className="flex items-start gap-3">
            <module.icon size={20} className="flex-shrink-0 mt-1" />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm leading-tight">{module.title}</h3>
              <p className="text-xs opacity-70 mt-1">{module.topics} topics</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
