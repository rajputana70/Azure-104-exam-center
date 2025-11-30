"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

interface Command {
  category: string
  description: string
  command: string
}

const cliCommands: Command[] = [
  {
    category: "Account Management",
    description: "Login to Azure",
    command: "az login",
  },
  {
    category: "Account Management",
    description: "Set active subscription",
    command: "az account set --subscription 'SUBSCRIPTION_ID'",
  },
  {
    category: "Resource Groups",
    description: "Create a resource group",
    command: "az group create --name myResourceGroup --location eastus",
  },
  {
    category: "Resource Groups",
    description: "List all resource groups",
    command: "az group list --output table",
  },
  {
    category: "Virtual Networks",
    description: "Create a virtual network",
    command: "az network vnet create --resource-group myResourceGroup --name myVNet --address-prefix 10.0.0.0/16",
  },
  {
    category: "Virtual Networks",
    description: "Create a subnet",
    command:
      "az network vnet subnet create --resource-group myResourceGroup --vnet-name myVNet --name mySubnet --address-prefix 10.0.0.0/24",
  },
  {
    category: "Virtual Machines",
    description: "Create a VM",
    command: "az vm create --resource-group myResourceGroup --name myVM --image UbuntuLTS --admin-username azureuser",
  },
  {
    category: "Virtual Machines",
    description: "Start a VM",
    command: "az vm start --resource-group myResourceGroup --name myVM",
  },
  {
    category: "Virtual Machines",
    description: "Stop a VM",
    command: "az vm stop --resource-group myResourceGroup --name myVM",
  },
  {
    category: "Storage",
    description: "Create a storage account",
    command: "az storage account create --name mystorageaccount --resource-group myResourceGroup --location eastus",
  },
  {
    category: "Storage",
    description: "List storage accounts",
    command: "az storage account list --output table",
  },
  {
    category: "Networking",
    description: "Create a Network Security Group",
    command: "az network nsg create --resource-group myResourceGroup --name myNSG",
  },
  {
    category: "Networking",
    description: "Add NSG rule",
    command:
      "az network nsg rule create --resource-group myResourceGroup --nsg-name myNSG --name allowHTTP --priority 100 --source-address-prefixes '*' --source-port-ranges '*' --destination-address-prefixes '*' --destination-port-ranges 80 --access Allow --protocol Tcp",
  },
  {
    category: "App Service",
    description: "Create an App Service plan",
    command: "az appservice plan create --name myAppServicePlan --resource-group myResourceGroup --sku B1 --is-linux",
  },
  {
    category: "SQL Database",
    description: "Create a SQL Server",
    command:
      "az sql server create --name myserver --resource-group myResourceGroup --location eastus --admin-user sqladmin --admin-password YourPassword123!",
  },
]

export default function CLICommands() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = (command: string, index: number) => {
    navigator.clipboard.writeText(command)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const categories = Array.from(new Set(cliCommands.map((c) => c.category)))

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-8">Azure CLI Commands</h2>
      <div className="space-y-6">
        {categories.map((category, catIdx) => (
          <Card key={catIdx} className="bg-card border-border/40 p-6">
            <h3 className="font-semibold text-lg mb-4 text-primary">{category}</h3>
            <div className="space-y-3">
              {cliCommands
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
