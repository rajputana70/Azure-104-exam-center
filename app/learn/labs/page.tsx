"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code2, FileText, CheckCircle2 } from "lucide-react"

export default function LabsPage() {
  const labs = [
    {
      module: "Identity & Governance",
      title: "Lab 1: Create and Manage Azure AD Users and Groups",
      difficulty: "Beginner",
      duration: "30 min",
      objectives: [
        "Create multiple Azure AD users with various roles",
        "Create security groups and assign members",
        "Configure self-service password reset",
        "Implement group-based access control",
      ],
      steps: [
        "Sign in to Azure Portal → Azure Active Directory",
        "Create 5 test users with different departments",
        "Create 2 security groups: 'Finance Team' and 'Engineering Team'",
        "Add users to appropriate groups",
        "Assign roles to groups instead of individual users",
        "Enable SSPR for users",
      ],
    },
    {
      module: "Identity & Governance",
      title: "Lab 2: Implement RBAC and Custom Roles",
      difficulty: "Intermediate",
      duration: "45 min",
      objectives: [
        "Create custom RBAC roles with specific permissions",
        "Assign built-in and custom roles at different scopes",
        "Understand role inheritance",
        "Review and audit access",
      ],
      steps: [
        "Create a custom role that allows only read access to VMs",
        "Assign the custom role to a user at resource group level",
        "Create another role with write permissions to storage",
        "Assign this role at the subscription level",
        "Use Access Reviews to audit who has what permissions",
      ],
    },
    {
      module: "Storage",
      title: "Lab 3: Configure Azure Storage Accounts and Lifecycle",
      difficulty: "Beginner",
      duration: "40 min",
      objectives: [
        "Create storage accounts with different replication options",
        "Configure lifecycle management policies",
        "Set access tiers",
        "Implement storage firewalls",
      ],
      steps: [
        "Create a storage account with GRS replication",
        "Create a container and upload files",
        "Configure lifecycle policy to move to cool tier after 30 days",
        "Set archive tier for data older than 90 days",
        "Enable firewall and add your IP address to allowed list",
      ],
    },
    {
      module: "Compute",
      title: "Lab 4: Deploy and Configure Virtual Machines",
      difficulty: "Beginner",
      duration: "50 min",
      objectives: [
        "Create Windows and Linux VMs",
        "Configure VM settings and networking",
        "Install extensions and custom scripts",
        "Resize and manage VMs",
      ],
      steps: [
        "Create a Windows Server VM with specific size",
        "Create a Linux Ubuntu VM in the same VNet",
        "Configure NSG rules to allow RDP/SSH",
        "Connect to both VMs",
        "Resize one VM to a different size",
      ],
    },
    {
      module: "Networking",
      title: "Lab 5: Design Virtual Networks and NSGs",
      difficulty: "Intermediate",
      duration: "60 min",
      objectives: [
        "Design VNet architecture with multiple subnets",
        "Configure NSG rules for network segmentation",
        "Implement service endpoints",
        "Test connectivity between subnets",
      ],
      steps: [
        "Create VNet with address space 10.0.0.0/16",
        "Create 3 subnets: frontend (10.0.1.0/24), app (10.0.2.0/24), data (10.0.3.0/24)",
        "Create NSGs for each subnet with specific rules",
        "Implement NSG rule to allow frontend→app but deny app→frontend",
        "Create service endpoint for storage in data subnet",
      ],
    },
    {
      module: "Monitoring",
      title: "Lab 6: Set Up Monitoring and Alerts",
      difficulty: "Intermediate",
      duration: "45 min",
      objectives: [
        "Create Log Analytics workspace",
        "Configure diagnostic settings",
        "Create custom alerts",
        "Build monitoring dashboard",
      ],
      steps: [
        "Create Log Analytics workspace",
        "Enable diagnostics for VMs and storage accounts",
        "Create alert when CPU > 80% for 5 minutes",
        "Create action group to send email notifications",
        "Build custom dashboard with key metrics",
      ],
    },
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Hands-On Labs</h1>
            <p className="text-lg text-foreground/70">
              Practical exercises to reinforce your Azure Administrator knowledge
            </p>
          </div>

          {/* Labs Grid */}
          <div className="space-y-6">
            {labs.map((lab, idx) => (
              <Card key={idx} className="p-6 border-border/40 hover:border-primary/40 transition">
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs font-semibold text-accent uppercase mb-1">{lab.module}</p>
                      <h3 className="text-xl font-bold">{lab.title}</h3>
                    </div>
                    <div className="flex gap-2 text-xs">
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded">{lab.difficulty}</span>
                      <span className="bg-accent/10 text-accent px-2 py-1 rounded">{lab.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-primary" />
                      Learning Objectives
                    </h4>
                    <ul className="space-y-2">
                      {lab.objectives.map((obj, i) => (
                        <li key={i} className="text-sm text-foreground/70 flex gap-2">
                          <span className="text-accent flex-shrink-0">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Code2 size={18} className="text-accent" />
                      Lab Steps
                    </h4>
                    <ol className="space-y-2">
                      {lab.steps.map((step, i) => (
                        <li key={i} className="text-sm text-foreground/70 flex gap-2">
                          <span className="text-primary font-bold flex-shrink-0">{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="bg-primary hover:bg-primary/90">Start Lab</Button>
                  <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                    <FileText size={16} />
                    Download Lab Guide
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <Card className="mt-12 p-8 border-border/40 bg-gradient-to-br from-primary/5 to-accent/5">
            <h2 className="text-2xl font-bold mb-4">Tips for Lab Success</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary font-bold text-lg flex-shrink-0">1</span>
                <span className="text-foreground/70">
                  Read each lab completely before starting. Understand what you're trying to achieve.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold text-lg flex-shrink-0">2</span>
                <span className="text-foreground/70">
                  Don't just follow steps blindly. Understand WHY each step is necessary.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold text-lg flex-shrink-0">3</span>
                <span className="text-foreground/70">
                  Repeat each lab 2-3 times until you can do it without referring to instructions.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold text-lg flex-shrink-0">4</span>
                <span className="text-foreground/70">
                  Clean up resources after each lab to avoid unnecessary Azure charges.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold text-lg flex-shrink-0">5</span>
                <span className="text-foreground/70">
                  Use Azure CLI for labs when possible to practice command-line administration.
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
