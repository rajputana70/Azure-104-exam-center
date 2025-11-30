"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Code2, Zap, ChevronDown, Award, Target, Lightbulb } from "lucide-react"
import ModuleResources from "./module-resources"

interface Topic {
  id: string
  title: string
  description: string
  icon: "book" | "code" | "lightning"
}

interface Module {
  title: string
  description: string
  overview: string
  topics: Topic[]
  learningOutcomes: string[]
  estimatedHours: number
}

const modules: Record<string, Module> = {
  "1": {
    title: "Manage Azure Identities & Governance",
    description: "Master Azure AD, RBAC, policies, and compliance",
    overview:
      "Learn to manage user identities, configure role-based access control, implement Azure policies, and ensure compliance with organizational standards.",
    learningOutcomes: [
      "Configure Azure Active Directory for user and group management",
      "Implement RBAC with built-in and custom roles",
      "Apply Azure policies for governance and compliance",
      "Manage subscriptions, tenants, and billing",
    ],
    estimatedHours: 12,
    topics: [
      {
        id: "1-1",
        title: "Azure Active Directory (Azure AD)",
        description: "User and group management, directory synchronization, and tenant configuration",
        icon: "book",
      },
      {
        id: "1-2",
        title: "Role-Based Access Control (RBAC)",
        description: "Built-in roles, custom roles, scope management, and access reviews",
        icon: "code",
      },
      {
        id: "1-3",
        title: "Azure Policy & Governance",
        description: "Policy definitions, assignments, compliance, and remediation",
        icon: "lightning",
      },
      {
        id: "1-4",
        title: "Manage Subscriptions & Tenants",
        description: "Subscription management, cost control, and resource organization",
        icon: "book",
      },
      {
        id: "1-5",
        title: "Azure AD Security Features",
        description: "MFA, Conditional Access, and identity protection",
        icon: "code",
      },
      {
        id: "1-6",
        title: "Compliance & Auditing",
        description: "Compliance Manager, auditing, and reporting",
        icon: "lightning",
      },
      {
        id: "1-7",
        title: "Service Principals & Managed Identities",
        description: "Application authentication and authorization",
        icon: "book",
      },
      {
        id: "1-8",
        title: "Azure Lighthouse",
        description: "Cross-tenant management and delegation",
        icon: "code",
      },
    ],
  },
  "2": {
    title: "Implement & Manage Storage",
    description: "Storage accounts, databases, and data protection",
    overview:
      "Configure and manage Azure storage solutions including blob storage, tables, queues, and databases with security and compliance measures.",
    learningOutcomes: [
      "Create and manage Azure Storage accounts with various replication options",
      "Implement blob storage lifecycle policies",
      "Configure Azure SQL Database and scaling options",
      "Implement storage security and encryption",
    ],
    estimatedHours: 14,
    topics: [
      {
        id: "2-1",
        title: "Azure Storage Accounts",
        description: "Creation, configuration, and management of storage accounts",
        icon: "book",
      },
      {
        id: "2-2",
        title: "Blob Storage",
        description: "Blobs, containers, lifecycle management, and tiering",
        icon: "code",
      },
      {
        id: "2-3",
        title: "Azure SQL Database",
        description: "Database creation, configuration, and scaling",
        icon: "lightning",
      },
      {
        id: "2-4",
        title: "Storage Security",
        description: "Encryption, firewalls, and access control",
        icon: "book",
      },
      {
        id: "2-5",
        title: "Backup & Recovery",
        description: "Azure Backup and disaster recovery solutions",
        icon: "code",
      },
      {
        id: "2-6",
        title: "Data Migration",
        description: "Azure Data Box and data migration tools",
        icon: "lightning",
      },
      {
        id: "2-7",
        title: "Monitoring Storage",
        description: "Storage analytics and performance monitoring",
        icon: "book",
      },
    ],
  },
  "3": {
    title: "Deploy & Manage Compute Resources",
    description: "VMs, containers, app services, and scaling",
    overview:
      "Deploy and manage virtual machines, containers, and app services with proper scaling, monitoring, and maintenance strategies.",
    learningOutcomes: [
      "Create and manage Azure Virtual Machines with various configurations",
      "Deploy containerized applications using AKS and Container Instances",
      "Configure App Service with deployment slots and scaling",
      "Implement Infrastructure as Code with ARM templates and Bicep",
    ],
    estimatedHours: 16,
    topics: [
      {
        id: "3-1",
        title: "Virtual Machines (VMs)",
        description: "VM creation, sizing, and configuration",
        icon: "book",
      },
      {
        id: "3-2",
        title: "VM Images & Snapshots",
        description: "Creating and managing VM images",
        icon: "code",
      },
      {
        id: "3-3",
        title: "Auto Scaling & Load Balancing",
        description: "Virtual machine scale sets and load balancers",
        icon: "lightning",
      },
      {
        id: "3-4",
        title: "Azure App Service",
        description: "Web apps, app plans, and deployment slots",
        icon: "book",
      },
      {
        id: "3-5",
        title: "Azure Container Instances",
        description: "Container deployment and management",
        icon: "code",
      },
      {
        id: "3-6",
        title: "Azure Kubernetes Service (AKS)",
        description: "Kubernetes clusters and orchestration",
        icon: "lightning",
      },
      {
        id: "3-7",
        title: "Serverless Computing",
        description: "Azure Functions and Logic Apps",
        icon: "book",
      },
      {
        id: "3-8",
        title: "Batch Processing",
        description: "Azure Batch for parallel processing",
        icon: "code",
      },
      {
        id: "3-9",
        title: "ARM Templates",
        description: "Infrastructure as Code and deployment",
        icon: "lightning",
      },
    ],
  },
  "4": {
    title: "Configure & Manage Virtual Networks",
    description: "VNets, NSGs, load balancers, and connectivity",
    overview:
      "Design and implement virtual networks with proper security, routing, and connectivity to on-premises infrastructure.",
    learningOutcomes: [
      "Design and implement Azure Virtual Networks with subnetting",
      "Configure Network Security Groups and Azure Firewall",
      "Implement hybrid connectivity with VPN and ExpressRoute",
      "Configure load balancing and traffic management",
    ],
    estimatedHours: 13,
    topics: [
      {
        id: "4-1",
        title: "Virtual Networks (VNets)",
        description: "VNet creation, subnetting, and address spaces",
        icon: "book",
      },
      {
        id: "4-2",
        title: "Network Security Groups (NSGs)",
        description: "Security rules, filtering, and monitoring",
        icon: "code",
      },
      {
        id: "4-3",
        title: "Azure Firewall",
        description: "Firewall configuration and management",
        icon: "lightning",
      },
      {
        id: "4-4",
        title: "VPN Gateways",
        description: "Site-to-site and point-to-site connections",
        icon: "book",
      },
      {
        id: "4-5",
        title: "ExpressRoute",
        description: "Private connectivity to Azure",
        icon: "code",
      },
      {
        id: "4-6",
        title: "Network Routing",
        description: "Route tables and user-defined routes",
        icon: "lightning",
      },
      {
        id: "4-7",
        title: "Azure Load Balancer",
        description: "Load balancing solutions and configuration",
        icon: "book",
      },
      {
        id: "4-8",
        title: "DNS & Traffic Management",
        description: "Azure DNS and Traffic Manager",
        icon: "code",
      },
    ],
  },
  "5": {
    title: "Monitor & Maintain Azure Resources",
    description: "Monitoring, backups, updates, and maintenance",
    overview: "Monitor resource performance, manage updates, implement backup strategies, and maintain service health.",
    learningOutcomes: [
      "Implement comprehensive monitoring with Azure Monitor",
      "Configure alerts and action groups for incident response",
      "Manage updates and patches for Azure VMs",
      "Implement backup and disaster recovery strategies",
    ],
    estimatedHours: 11,
    topics: [
      {
        id: "5-1",
        title: "Azure Monitor",
        description: "Metrics, logs, and diagnostics",
        icon: "book",
      },
      {
        id: "5-2",
        title: "Application Insights",
        description: "Application performance monitoring",
        icon: "code",
      },
      {
        id: "5-3",
        title: "Alerts & Notifications",
        description: "Setting up alerts and action groups",
        icon: "lightning",
      },
      {
        id: "5-4",
        title: "Update Management",
        description: "Patch management and OS updates",
        icon: "book",
      },
      {
        id: "5-5",
        title: "Backup & Site Recovery",
        description: "Backup strategies and disaster recovery",
        icon: "code",
      },
      {
        id: "5-6",
        title: "Cost Management",
        description: "Cost analysis and optimization",
        icon: "lightning",
      },
    ],
  },
}

interface ModuleContentProps {
  moduleId: string
}

const getTopicDetails = (topicId: string) => {
  const details: Record<
    string,
    {
      explanation: string
      keyPoints: string[]
      examples: string[]
      cliCommands: Array<{ command: string; description: string }>
      bestPractices: string[]
      commonMistakes: string[]
    }
  > = {
    "1-1": {
      explanation:
        "Azure AD is Microsoft's cloud-based identity and access management service. It provides centralized user and group management, directory synchronization (Azure AD Connect), and multi-tenant support for both cloud and hybrid environments.",
      keyPoints: [
        "Azure AD is a directory service in the cloud, not the same as on-premises Active Directory",
        "Users are identified by User Principal Name (UPN) format",
        "Supports both cloud-only and hybrid (synced) identities",
        "Provides Single Sign-On (SSO) for multiple applications",
      ],
      examples: [
        "Creating users and groups in Azure AD portal",
        "Syncing on-premises AD with Azure AD Connect",
        "Configuring single sign-on (SSO) with SAML applications",
        "Setting up guest users for B2B collaboration",
        "Implementing self-service password reset (SSPR)",
      ],
      cliCommands: [
        {
          command:
            "az ad user create --display-name 'John Doe' --user-principal-name john@contoso.com --password 'SecurePass123!'",
          description: "Create a new Azure AD user",
        },
        {
          command: "az ad group create --display-name 'IT Admins' --mail-nickname 'itadmins'",
          description: "Create an Azure AD group",
        },
        {
          command: "az ad group member add --group 'IT Admins' --member-id <user-object-id>",
          description: "Add user to an Azure AD group",
        },
      ],
      bestPractices: [
        "Use Azure AD Connect for hybrid environments to maintain a single identity",
        "Enable multi-factor authentication (MFA) for all administrative accounts",
        "Regularly review guest user access and remove inactive accounts",
        "Use dynamic groups to automatically manage membership based on attributes",
        "Implement Conditional Access policies for security",
      ],
      commonMistakes: [
        "Confusing Azure AD with on-premises Active Directory",
        "Not implementing MFA for privileged accounts",
        "Over-granting permissions to user accounts",
        "Not cleaning up orphaned accounts from terminated employees",
      ],
    },
    "1-2": {
      explanation:
        "RBAC in Azure enables fine-grained access control through role assignments at different scopes (subscription, resource group, resource). Built-in roles cover most scenarios, while custom roles provide flexibility for specific requirements.",
      keyPoints: [
        "RBAC uses three elements: Security Principal, Role Definition, and Scope",
        "Roles can be assigned at subscription, resource group, or resource level",
        "Permissions are cumulative across scopes (lowest scope wins)",
        "Built-in roles cover most common scenarios",
      ],
      examples: [
        "Assigning 'Contributor' role to users at resource group level",
        "Creating custom roles with specific permissions",
        "Using privileged role management (PIM) for admin roles",
        "Reviewing access with access reviews for compliance",
      ],
      cliCommands: [
        {
          command:
            "az role assignment create --assignee <user-id> --role 'Contributor' --scope /subscriptions/<sub-id>/resourceGroups/<rg-name>",
          description: "Create RBAC role assignment",
        },
        {
          command: "az role definition create --role-definition @myrole.json",
          description: "Create a custom role",
        },
        {
          command: "az role assignment list --assignee <user-id>",
          description: "List all role assignments for a user",
        },
      ],
      bestPractices: [
        "Follow principle of least privilege (PoLP)",
        "Use built-in roles whenever possible",
        "Assign roles at the resource group level rather than subscription",
        "Use Azure AD groups for role assignments instead of individual users",
        "Regularly audit role assignments",
      ],
      commonMistakes: [
        "Assigning Owner role too broadly",
        "Not removing roles when users change positions",
        "Using individual role assignments instead of groups",
        "Not understanding scope inheritance",
      ],
    },
    "2-1": {
      explanation:
        "Azure Storage Accounts are containers for all Azure Storage data objects. They provide a unique namespace in Azure for your data with various redundancy options (LRS, ZRS, GRS, GZRS) to protect against data loss.",
      keyPoints: [
        "Storage account names must be globally unique",
        "Multiple redundancy options available: LRS, ZRS, GRS, GZRS",
        "Supports hot, cool, and archive access tiers",
        "Can be accessed via REST API, SDKs, Azure CLI, or Portal",
      ],
      examples: [
        "Creating storage accounts with replication strategies",
        "Configuring storage account access tiers for cost optimization",
        "Using managed disks for VMs",
        "Implementing storage account firewalls and private endpoints",
      ],
      cliCommands: [
        {
          command:
            "az storage account create --name mystorageacct --resource-group myResourceGroup --location eastus --sku Standard_GRS",
          description: "Create a storage account with GRS replication",
        },
        {
          command: "az storage account update --name mystorageacct --resource-group myResourceGroup --access-tier Cool",
          description: "Change storage account access tier",
        },
      ],
      bestPractices: [
        "Use GRS or GZRS for critical data to ensure regional redundancy",
        "Implement lifecycle policies to move data to cheaper tiers",
        "Enable storage account firewalls for security",
        "Use SAS tokens for temporary access instead of connection strings",
        "Enable audit logging for compliance",
      ],
      commonMistakes: [
        "Using LRS for critical data without backup",
        "Not implementing lifecycle policies, wasting money on hot storage",
        "Storing connection strings in application code",
        "Not monitoring storage account costs",
      ],
    },
    "3-1": {
      explanation:
        "Virtual Machines in Azure provide on-demand computing resources. You can choose VM sizes based on workload, configure networking, select operating systems, and manage the full VM lifecycle.",
      keyPoints: [
        "VM sizes range from B-series (burstable) to M-series (memory optimized)",
        "Choose between Windows and Linux operating systems",
        "VMs require associated resources: NIC, subnet, storage",
        "Boot diagnostics help troubleshoot startup issues",
      ],
      examples: [
        "Creating Windows and Linux VMs from portal or CLI",
        "Resizing VMs based on performance requirements",
        "Configuring VM extensions for custom configurations",
        "Using boot diagnostics for troubleshooting",
      ],
      cliCommands: [
        {
          command: "az vm create --resource-group myResourceGroup --name myVM --image UbuntuLTS --size Standard_B2s",
          description: "Create a Linux VM",
        },
        {
          command: "az vm resize --resource-group myResourceGroup --name myVM --size Standard_D2s_v3",
          description: "Resize a VM to a larger size",
        },
      ],
      bestPractices: [
        "Right-size VMs based on actual performance needs",
        "Use managed disks for better reliability and cost",
        "Implement backup policies for important VMs",
        "Keep OS and applications patched and updated",
        "Use availability sets or zones for high availability",
      ],
      commonMistakes: [
        "Over-provisioning VM sizes, wasting money",
        "Not implementing backup strategies",
        "Leaving unmanaged disks orphaned",
        "Not resizing under-utilized VMs",
      ],
    },
    "4-1": {
      explanation:
        "Virtual Networks provide isolated networking environments in Azure. You define address spaces, create subnets, and connect resources securely within the VNet and to other networks.",
      keyPoints: [
        "VNets use classless inter-domain routing (CIDR) notation",
        "Subnets divide VNets into smaller address ranges",
        "Service endpoints and private endpoints control data access",
        "Network Security Groups filter traffic at subnet/NIC level",
      ],
      examples: [
        "Creating VNets with custom address ranges (e.g., 10.0.0.0/16)",
        "Creating and managing subnets for different tiers",
        "Implementing service endpoints for PaaS services",
        "Using private endpoints for secure data access",
      ],
      cliCommands: [
        {
          command:
            "az network vnet create --resource-group myResourceGroup --name myVNet --address-prefix 10.0.0.0/16 --subnet-name mySubnet --subnet-prefix 10.0.0.0/24",
          description: "Create a VNet with subnet",
        },
        {
          command:
            "az network vnet subnet create --resource-group myResourceGroup --vnet-name myVNet --name backendSubnet --address-prefix 10.0.1.0/24",
          description: "Add a subnet to existing VNet",
        },
      ],
      bestPractices: [
        "Plan your address space to avoid conflicts and future expansion issues",
        "Use separate subnets for different application tiers",
        "Implement NSGs to control traffic between subnets",
        "Use service endpoints for PaaS services to avoid data exfiltration",
        "Document your network topology",
      ],
      commonMistakes: [
        "Using overlapping address spaces",
        "Not planning for network growth",
        "Creating too many subnets unnecessarily",
        "Not using NSGs for segmentation",
      ],
    },
    "5-1": {
      explanation:
        "Azure Monitor collects, analyzes, and acts on telemetry from cloud and on-premises environments. It provides comprehensive monitoring for applications, infrastructure, and custom metrics.",
      keyPoints: [
        "Collects metrics (numerical values) and logs (text data)",
        "Supports custom metrics and logs via SDKs",
        "Azure Monitor Logs uses Kusto Query Language (KQL)",
        "Integrates with action groups for automated responses",
      ],
      examples: [
        "Creating custom metrics for application-specific KPIs",
        "Setting up diagnostic settings to send logs to Log Analytics",
        "Creating workbooks for data visualization",
        "Using KQL for advanced log analysis and querying",
      ],
      cliCommands: [
        {
          command:
            "az monitor metrics list --resource /subscriptions/<sub-id>/resourceGroups/<rg>/providers/Microsoft.Compute/virtualMachines/<vm-name>",
          description: "List metrics for a VM",
        },
        {
          command:
            "az monitor log-analytics query --workspace <workspace-id> --analytics-query 'AzureDiagnostics | take 10'",
          description: "Query logs from Log Analytics",
        },
      ],
      bestPractices: [
        "Implement monitoring from day one of resource creation",
        "Set up actionable alerts, not just informational",
        "Use Log Analytics workspaces to centralize logs",
        "Implement retention policies to manage costs",
        "Create dashboards for key metrics",
      ],
      commonMistakes: [
        "Creating alerts for every metric without filtering noise",
        "Not retaining logs long enough for compliance",
        "Not correlating metrics and logs together",
        "Ignoring cost implications of high-volume logging",
      ],
    },
  }
  return (
    details[topicId] || {
      explanation: "Detailed content available in learning module",
      keyPoints: [],
      examples: [],
      cliCommands: [],
      bestPractices: [],
      commonMistakes: [],
    }
  )
}

export default function ModuleContent({ moduleId }: ModuleContentProps) {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null)
  const module = modules[moduleId]

  if (!module) return <div>Module not found</div>

  return (
    <div>
      {/* Module Resources Section */}
      <ModuleResources moduleId={moduleId} />

      <Card className="p-8 border-border/40 mb-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-4">{module.title}</h2>
          <p className="text-foreground/70 mb-4">{module.overview}</p>
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
              <Award size={18} className="text-primary" />
              <span className="text-sm font-semibold">{module.estimatedHours} hours</span>
            </div>
            <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-lg">
              <Target size={18} className="text-accent" />
              <span className="text-sm font-semibold">{module.topics.length} Topics</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Lightbulb size={20} className="text-primary" />
            Learning Outcomes
          </h3>
          <ul className="space-y-2">
            {module.learningOutcomes.map((outcome, idx) => (
              <li key={idx} className="flex gap-3 text-sm">
                <span className="text-primary font-bold flex-shrink-0">{idx + 1}.</span>
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <div className="space-y-4">
        {module.topics.map((topic) => {
          const details = getTopicDetails(topic.id)
          const isExpanded = expandedTopic === topic.id

          return (
            <Card key={topic.id} className="border-border/40 overflow-hidden">
              <button
                onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition"
              >
                <div className="flex items-center gap-4 text-left flex-1">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    {topic.icon === "book" && <BookOpen size={20} className="text-primary" />}
                    {topic.icon === "code" && <Code2 size={20} className="text-primary" />}
                    {topic.icon === "lightning" && <Zap size={20} className="text-primary" />}
                  </div>
                  <div>
                    <h4 className="font-bold">{topic.title}</h4>
                    <p className="text-sm text-foreground/70">{topic.description}</p>
                  </div>
                </div>
                <ChevronDown size={20} className={`flex-shrink-0 transition ${isExpanded ? "rotate-180" : ""}`} />
              </button>

              {isExpanded && (
                <div className="px-6 pb-6 border-t border-border/40 space-y-6">
                  {/* Explanation Section */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb size={18} className="text-accent" />
                      <h5 className="font-semibold">Explanation</h5>
                    </div>
                    <p className="text-sm text-foreground/70 leading-relaxed">{details.explanation}</p>
                  </div>

                  {/* Key Points Section */}
                  {details.keyPoints.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-sm mb-3">Key Points to Remember</h5>
                      <ul className="space-y-2">
                        {details.keyPoints.map((point, idx) => (
                          <li key={idx} className="flex gap-2 text-sm text-foreground/70">
                            <span className="text-primary font-bold flex-shrink-0">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Examples & Use Cases Section */}
                  {details.examples.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-sm mb-3">Real-World Examples & Use Cases</h5>
                      <ul className="space-y-2">
                        {details.examples.map((example, idx) => (
                          <li key={idx} className="flex gap-2 text-sm text-foreground/70">
                            <span className="text-accent flex-shrink-0">→</span>
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* CLI Commands Section */}
                  {details.cliCommands.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-sm mb-3">Azure CLI Commands</h5>
                      <div className="space-y-2">
                        {details.cliCommands.map((cmd, idx) => (
                          <div key={idx} className="bg-card rounded-lg p-3 border border-border/40">
                            <p className="text-xs text-foreground/60 mb-2">{cmd.description}</p>
                            <code className="text-xs bg-muted/50 p-2 rounded block font-mono text-foreground/70 overflow-x-auto break-words">
                              {cmd.command}
                            </code>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Best Practices Section */}
                  {details.bestPractices.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-sm mb-3 text-green-600 dark:text-green-400">Best Practices</h5>
                      <ul className="space-y-2 bg-green-50 dark:bg-green-950/20 p-3 rounded-lg border border-green-200 dark:border-green-900">
                        {details.bestPractices.map((practice, idx) => (
                          <li key={idx} className="flex gap-2 text-sm text-foreground/70">
                            <span className="text-green-600 dark:text-green-400 flex-shrink-0">✓</span>
                            <span>{practice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Common Mistakes Section */}
                  {details.commonMistakes.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-sm mb-3 text-red-600 dark:text-red-400">
                        Common Mistakes to Avoid
                      </h5>
                      <ul className="space-y-2 bg-red-50 dark:bg-red-950/20 p-3 rounded-lg border border-red-200 dark:border-red-900">
                        {details.commonMistakes.map((mistake, idx) => (
                          <li key={idx} className="flex gap-2 text-sm text-foreground/70">
                            <span className="text-red-600 dark:text-red-400 flex-shrink-0">✗</span>
                            <span>{mistake}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Button className="w-full bg-primary hover:bg-primary/90">Practice Questions on {topic.title}</Button>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
