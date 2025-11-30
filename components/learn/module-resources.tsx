"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

interface ModuleResourcesProps {
  moduleId: string
}

const moduleLinks: Record<string, { domain: string; link: string; description: string }> = {
  "1": {
    domain: "Manage Azure Identities & Governance",
    link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-identities-governance/",
    description: "Official Microsoft Learn path covering Azure AD, RBAC, policies, and compliance",
  },
  "2": {
    domain: "Implement & Manage Storage",
    link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-storage/",
    description: "Official Microsoft Learn path covering storage accounts, databases, and data protection",
  },
  "3": {
    domain: "Deploy & Manage Compute Resources",
    link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/",
    description: "Official Microsoft Learn path covering VMs, containers, app services, and scaling",
  },
  "4": {
    domain: "Configure & Manage Virtual Networks",
    link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/",
    description: "Official Microsoft Learn path covering VNets, NSGs, load balancers, and connectivity",
  },
  "5": {
    domain: "Monitor & Maintain Azure Resources",
    link: "https://learn.microsoft.com/en-us/training/paths/az-104-monitor-backup-resources/",
    description: "Official Microsoft Learn path covering monitoring, backups, updates, and maintenance",
  },
}

export default function ModuleResources({ moduleId }: ModuleResourcesProps) {
  const resource = moduleLinks[moduleId]

  if (!resource) return null

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 mb-8">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold mb-2">Official Microsoft Learn Path</h3>
          <p className="text-sm text-foreground/70 mb-3">{resource.description}</p>
          <p className="text-xs text-foreground/60 mb-4">Domain: {resource.domain}</p>
        </div>
        <ExternalLink className="text-primary flex-shrink-0" size={24} />
      </div>
      <a href={resource.link} target="_blank" rel="noopener noreferrer" className="inline-block">
        <Button className="bg-primary hover:bg-primary/90">
          View Complete Learning Path
          <ExternalLink size={16} className="ml-2" />
        </Button>
      </a>
    </Card>
  )
}
