"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, CheckCircle2 } from "lucide-react"

const domains = [
  {
    id: "Identity & Governance",
    name: "Manage Azure Identities & Governance",
    percentage: "20%",
    topics: ["Azure AD", "RBAC", "Policies", "Compliance"],
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    id: "Storage",
    name: "Implement & Manage Storage",
    percentage: "25%",
    topics: ["Storage Accounts", "Databases", "Backup", "Lifecycle"],
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    id: "Compute",
    name: "Deploy & Manage Compute Resources",
    percentage: "25%",
    topics: ["VMs", "App Service", "Containers", "Scaling"],
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    id: "Networking",
    name: "Configure & Manage Virtual Networks",
    percentage: "15%",
    topics: ["VNets", "Security", "Connectivity", "Load Balancing"],
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    id: "Monitoring",
    name: "Monitor & Maintain Azure Resources",
    percentage: "15%",
    topics: ["Azure Monitor", "Logging", "Alerts", "Backup"],
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
]

interface DomainSelectorProps {
  onSelect: (domains: string[]) => void
  onBack: () => void
}

export default function DomainSelector({ onSelect, onBack }: DomainSelectorProps) {
  const [selectedDomains, setSelectedDomains] = useState<string[]>([])

  const toggleDomain = (domainId: string) => {
    setSelectedDomains((prev) => (prev.includes(domainId) ? prev.filter((d) => d !== domainId) : [...prev, domainId]))
  }

  const handleStart = () => {
    if (selectedDomains.length === 0) {
      alert("Please select at least one domain")
      return
    }
    onSelect(selectedDomains)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Exam Selection
        </button>

        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Select Practice Domains</h1>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Choose one or more domains to practice. Each domain contains 10-15 targeted questions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {domains.map((domain) => (
            <Card
              key={domain.id}
              className={`p-6 border-border/40 cursor-pointer transition-all ${
                selectedDomains.includes(domain.id)
                  ? `ring-2 ring-primary ${domain.bgColor}`
                  : "hover:border-primary/40"
              }`}
              onClick={() => toggleDomain(domain.id)}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <h3 className={`font-semibold text-lg ${domain.color}`}>{domain.name}</h3>
                    <p className="text-sm text-foreground/60">{domain.percentage} of real exam</p>
                  </div>
                  <div className="flex-shrink-0">
                    <Checkbox
                      checked={selectedDomains.includes(domain.id)}
                      onChange={() => toggleDomain(domain.id)}
                      className="w-6 h-6"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wide">Key Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {domain.topics.map((topic) => (
                      <span key={topic} className="px-2 py-1 bg-muted/50 text-xs rounded text-foreground/70">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedDomains.includes(domain.id) && (
                  <div className="flex items-center gap-2 text-primary pt-2">
                    <CheckCircle2 size={16} />
                    <span className="text-sm font-medium">Selected</span>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <Card className="bg-muted/30 border-border/40 p-6">
          <div className="space-y-3">
            <p className="font-semibold">Selected Domains ({selectedDomains.length})</p>
            {selectedDomains.length === 0 ? (
              <p className="text-sm text-foreground/60">Select at least one domain to begin practice</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedDomains.map((domain) => {
                  const domainData = domains.find((d) => d.id === domain)
                  return (
                    <span key={domain} className={`px-3 py-1 rounded-full text-sm font-medium ${domainData?.bgColor}`}>
                      {domain}
                    </span>
                  )
                })}
              </div>
            )}
          </div>
        </Card>

        <div className="flex gap-4 justify-center">
          <Button onClick={onBack} variant="outline">
            Cancel
          </Button>
          <Button
            onClick={handleStart}
            disabled={selectedDomains.length === 0}
            className="bg-primary hover:bg-primary/90"
          >
            Start Practice ({selectedDomains.length} Domain{selectedDomains.length !== 1 ? "s" : ""})
          </Button>
        </div>
      </div>
    </div>
  )
}
