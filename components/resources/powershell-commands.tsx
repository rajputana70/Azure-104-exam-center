"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

interface PowerShellCommand {
  category: string
  description: string
  command: string
}

const psCommands: PowerShellCommand[] = [
  {
    category: "Authentication",
    description: "Connect to Azure",
    command: "Connect-AzAccount",
  },
  {
    category: "Authentication",
    description: "Set subscription",
    command: "Set-AzContext -SubscriptionId 'SUBSCRIPTION_ID'",
  },
  {
    category: "Resource Groups",
    description: "Create resource group",
    command: "New-AzResourceGroup -Name myResourceGroup -Location 'East US'",
  },
  {
    category: "Resource Groups",
    description: "Get all resource groups",
    command: "Get-AzResourceGroup | Format-Table",
  },
  {
    category: "Virtual Networks",
    description: "Create VNet",
    command:
      "$vnet = New-AzVirtualNetwork -Name myVNet -AddressPrefix 10.0.0.0/16 -ResourceGroupName myResourceGroup -Location 'East US'",
  },
  {
    category: "Virtual Networks",
    description: "Add subnet",
    command: "Add-AzVirtualNetworkSubnetConfig -Name mySubnet -VirtualNetwork $vnet -AddressPrefix 10.0.0.0/24",
  },
  {
    category: "Virtual Machines",
    description: "Create VM",
    command: "New-AzVm -ResourceGroupName myResourceGroup -Name myVM -Image UbuntuLts -Credential (Get-Credential)",
  },
  {
    category: "Virtual Machines",
    description: "Start VM",
    command: "Start-AzVM -ResourceGroupName myResourceGroup -Name myVM",
  },
  {
    category: "Virtual Machines",
    description: "Stop VM",
    command: "Stop-AzVM -ResourceGroupName myResourceGroup -Name myVM -Force",
  },
  {
    category: "Storage",
    description: "Create storage account",
    command:
      "New-AzStorageAccount -ResourceGroupName myResourceGroup -Name mystorageaccount -Location 'East US' -SkuName Standard_LRS",
  },
  {
    category: "Storage",
    description: "Get storage account key",
    command: "Get-AzStorageAccountKey -ResourceGroupName myResourceGroup -Name mystorageaccount",
  },
  {
    category: "RBAC",
    description: "Assign role",
    command:
      "New-AzRoleAssignment -ObjectId USER_OBJECT_ID -RoleDefinitionName 'Contributor' -Scope '/subscriptions/SUBSCRIPTION_ID/resourceGroups/myResourceGroup'",
  },
  {
    category: "App Service",
    description: "Create App Service plan",
    command:
      "New-AzAppServicePlan -Name myAppServicePlan -ResourceGroupName myResourceGroup -Location 'East US' -Tier Basic",
  },
  {
    category: "SQL Database",
    description: "Create SQL Server",
    command:
      "New-AzSqlServer -ResourceGroupName myResourceGroup -ServerName myserver -Location 'East US' -SqlAdministratorCredentials (Get-Credential)",
  },
]

export default function PowerShellCommands() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = (command: string, index: number) => {
    navigator.clipboard.writeText(command)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const categories = Array.from(new Set(psCommands.map((c) => c.category)))

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-8">PowerShell Commands</h2>
      <div className="space-y-6">
        {categories.map((category, catIdx) => (
          <Card key={catIdx} className="bg-card border-border/40 p-6">
            <h3 className="font-semibold text-lg mb-4 text-primary">{category}</h3>
            <div className="space-y-3">
              {psCommands
                .filter((c) => c.category === category)
                .map((cmd, idx) => (
                  <div key={idx} className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="font-semibold text-sm">{cmd.description}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(cmd.command, catIdx * 100 + idx)}
                        className="flex-shrink-0"
                      >
                        {copiedIndex === catIdx * 100 + idx ? (
                          <Check size={16} className="text-accent" />
                        ) : (
                          <Copy size={16} />
                        )}
                      </Button>
                    </div>
                    <code className="text-xs bg-background rounded px-3 py-2 block font-mono text-foreground/70 overflow-x-auto">
                      {cmd.command}
                    </code>
                  </div>
                ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
