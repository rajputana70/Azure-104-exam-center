export interface ExamQuestion {
  id: number
  text: string
  type: "single" | "multiple" | "scenario"
  options: string[]
  correctAnswer: number | number[]
  explanation: string
  domain: string
}

export const examQuestions: ExamQuestion[] = [
  {
    id: 1,
    text: "Your organization uses Azure AD to manage user identities. You need to implement multi-factor authentication (MFA) for all administrative accounts. Which Azure AD feature should you use?",
    type: "single",
    options: [
      "Azure AD Identity Protection",
      "Conditional Access",
      "Azure AD Privileged Identity Management",
      "Azure AD Password Protection",
    ],
    correctAnswer: 1,
    explanation:
      "Conditional Access policies in Azure AD allow you to enforce MFA based on specific conditions, including user roles and risk factors. This is the primary method for implementing MFA requirements.",
    domain: "Identity & Governance",
  },
  {
    id: 2,
    text: "You have a storage account in Azure with hot tier blobs. The data is rarely accessed after 90 days. You need to reduce storage costs. What should you do?",
    type: "single",
    options: [
      "Delete blobs manually after 90 days",
      "Implement an Azure Backup policy",
      "Configure lifecycle management to move blobs to cool tier",
      "Create a read-only copy of the data",
    ],
    correctAnswer: 2,
    explanation:
      "Azure Blob Storage lifecycle management rules automatically transition blobs between access tiers (hot, cool, archive) based on age, reducing costs for infrequently accessed data.",
    domain: "Storage",
  },
  {
    id: 3,
    text: "You need to deploy a Windows Server virtual machine in Azure with a specific configuration. You want to automate this deployment and ensure consistency. What should you use?",
    type: "single",
    options: [
      "Manual deployment through Azure Portal",
      "Azure PowerShell or Azure CLI scripts",
      "ARM Templates or Bicep",
      "Azure DevOps pipelines",
    ],
    correctAnswer: 2,
    explanation:
      "ARM Templates (JSON) or Bicep (declarative language) are designed for Infrastructure as Code, providing consistent, repeatable deployments of Azure resources.",
    domain: "Compute",
  },
  {
    id: 4,
    text: "You are designing a network that requires connectivity between Azure and your on-premises data center with high bandwidth and low latency. Which connectivity option should you choose?",
    type: "single",
    options: ["Site-to-site VPN Gateway", "Point-to-site VPN", "ExpressRoute", "Azure Virtual Network peering"],
    correctAnswer: 2,
    explanation:
      "ExpressRoute provides dedicated, private connections with consistent bandwidth and low latency, making it ideal for hybrid cloud scenarios requiring high performance.",
    domain: "Networking",
  },
  {
    id: 5,
    text: "You need to monitor application performance and receive alerts when response time exceeds 2 seconds. Which Azure service should you implement?",
    type: "single",
    options: ["Azure Storage Analytics", "Application Insights", "Azure Event Hubs", "Azure Service Bus"],
    correctAnswer: 1,
    explanation:
      "Application Insights provides application performance monitoring, custom metrics tracking, and alert capabilities for detecting performance issues like high response times.",
    domain: "Monitoring",
  },
  {
    id: 6,
    text: "You need to grant a user temporary elevated permissions for 8 hours to perform administrative tasks. What Azure AD feature should you implement?",
    type: "single",
    options: [
      "Role assignments",
      "Azure AD Privileged Identity Management (PIM)",
      "Access reviews",
      "Service principals",
    ],
    correctAnswer: 1,
    explanation:
      "Azure AD Privileged Identity Management enables just-in-time (JIT) access with time-bound role activation, providing temporary elevated permissions with audit trails.",
    domain: "Identity & Governance",
  },
  {
    id: 7,
    text: "Your storage account has sensitive data that must not be deleted. You need to prevent accidental or intentional deletion. What feature should you enable?",
    type: "single",
    options: [
      "Storage encryption",
      "Access control lists (ACLs)",
      "Azure Backup",
      "Immutable storage (Legal Hold or Time-based Retention)",
    ],
    correctAnswer: 3,
    explanation:
      "Immutable storage policies (legal hold or time-based retention) prevent deletion and modification of blobs, protecting against accidental or malicious data loss.",
    domain: "Storage",
  },
  {
    id: 8,
    text: "You need to deploy multiple identical virtual machines in Azure. You want to create a reusable template. What should you use?",
    type: "single",
    options: [
      "Azure VM extensions",
      "VM images or Azure Marketplace",
      "Azure virtual machine scale sets",
      "Custom script extension",
    ],
    correctAnswer: 2,
    explanation:
      "Azure Virtual Machine Scale Sets automatically deploy and manage multiple identical VMs, supporting auto-scaling based on demand and providing high availability.",
    domain: "Compute",
  },
  {
    id: 9,
    text: "You need to isolate network traffic between different departments. Which networking resource should you configure?",
    type: "single",
    options: [
      "Network interface cards (NICs)",
      "Subnets within a Virtual Network",
      "Public IP addresses",
      "Network gateways",
    ],
    correctAnswer: 1,
    explanation:
      "Subnets provide network segmentation within a Virtual Network, allowing you to organize and isolate resources by department or function.",
    domain: "Networking",
  },
  {
    id: 10,
    text: "Your Azure resources need to be backed up for disaster recovery. What is the recommended approach?",
    type: "single",
    options: [
      "Manually copy data daily",
      "Use Azure Backup and Site Recovery",
      "Store copies in on-premises storage",
      "Create manual snapshots weekly",
    ],
    correctAnswer: 1,
    explanation:
      "Azure Backup provides automated, scheduled backups with point-in-time recovery, while Site Recovery enables replication for disaster recovery scenarios.",
    domain: "Monitoring",
  },
  {
    id: 11,
    text: "You have an Azure AD tenant with multiple subscriptions. You need to ensure all subscriptions follow the same security policies. What should you implement?",
    type: "single",
    options: [
      "Azure Policy at the management group level",
      "Manual policy assignment per subscription",
      "Azure AD roles only",
      "Network Security Groups",
    ],
    correctAnswer: 0,
    explanation:
      "Azure Policy at the management group level ensures consistent policy enforcement across all subscriptions within the hierarchy.",
    domain: "Identity & Governance",
  },
  {
    id: 12,
    text: "Your application needs to store files with infrequent access and low retrieval cost tolerance. Which storage tier should you use?",
    type: "single",
    options: ["Hot tier", "Cool tier", "Archive tier", "Premium tier"],
    correctAnswer: 2,
    explanation:
      "Archive tier provides the lowest storage cost but has high retrieval latency and cost, suitable for infrequently accessed data with flexible retrieval timing.",
    domain: "Storage",
  },
  {
    id: 13,
    text: "You are scaling a web application to handle increased traffic. Which Azure compute option automatically scales based on demand without managing servers?",
    type: "single",
    options: ["Virtual Machines", "Azure App Service", "Azure Functions", "All of the above"],
    correctAnswer: 3,
    explanation:
      "Azure App Service and Azure Functions both support automatic scaling based on metrics and demand, providing serverless or managed hosting without server management.",
    domain: "Compute",
  },
  {
    id: 14,
    text: "You need to create a private endpoint for secure access to a storage account without exposing it to the internet. What should you configure?",
    type: "single",
    options: [
      "Public endpoint with IP restrictions",
      "Service endpoint in a subnet",
      "Private endpoint connected to a subnet",
      "Firewall rules only",
    ],
    correctAnswer: 2,
    explanation:
      "Private endpoints create a network interface in your subnet with a private IP address, enabling private connectivity to Azure services without internet exposure.",
    domain: "Networking",
  },
  {
    id: 15,
    text: "You want to collect logs from multiple Azure resources and analyze them centrally. What service should you use?",
    type: "single",
    options: ["Application Insights only", "Azure Monitor Logs (Log Analytics)", "Event Grid", "Azure Storage logs"],
    correctAnswer: 1,
    explanation:
      "Azure Monitor Logs (Log Analytics) provides centralized log collection, storage, and analysis capabilities for multiple Azure resources using Kusto Query Language (KQL).",
    domain: "Monitoring",
  },
  {
    id: 16,
    text: "A user reports they cannot access a resource they should have permission for. What should you check first?",
    type: "single",
    options: ["The user's password", "RBAC role assignments", "The network firewall", "The user's department"],
    correctAnswer: 1,
    explanation:
      "RBAC role assignments are the primary mechanism controlling resource access in Azure. Checking assignments is the first step in troubleshooting access issues.",
    domain: "Identity & Governance",
  },
  {
    id: 17,
    text: "You need to ensure data is replicated across multiple geographic regions for disaster recovery. Which storage replication option should you choose?",
    type: "single",
    options: [
      "Locally Redundant Storage (LRS)",
      "Geo-Redundant Storage (GRS)",
      "Zone-Redundant Storage (ZRS)",
      "Read-Access Geo-Redundant Storage (RA-GRS)",
    ],
    correctAnswer: 1,
    explanation:
      "Geo-Redundant Storage (GRS) replicates data to a secondary region, providing protection against regional outages and disasters.",
    domain: "Storage",
  },
  {
    id: 18,
    text: "Your organization wants to implement Infrastructure as Code for all Azure resources. Which tools support this approach?",
    type: "single",
    options: ["ARM Templates", "Bicep", "Terraform", "All of the above"],
    correctAnswer: 3,
    explanation:
      "ARM Templates (JSON), Bicep, and Terraform all support Infrastructure as Code approaches for defining and deploying Azure resources.",
    domain: "Compute",
  },
  {
    id: 19,
    text: "You need to securely connect multiple Azure Virtual Networks. What should you configure?",
    type: "single",
    options: ["Virtual Network peering", "VPN Gateway", "ExpressRoute", "Load balancer"],
    correctAnswer: 0,
    explanation:
      "Virtual Network peering enables direct, private connectivity between VNets with high bandwidth and low latency, without traversing the internet.",
    domain: "Networking",
  },
  {
    id: 20,
    text: "You need to receive notifications when a specific metric in Azure Monitor exceeds a threshold. What should you create?",
    type: "single",
    options: ["A diagnostic setting", "An alert rule", "A custom metric", "An action group"],
    correctAnswer: 1,
    explanation:
      "Alert rules in Azure Monitor trigger when metrics meet conditions, and can send notifications through action groups.",
    domain: "Monitoring",
  },
  // Continue with 45 more questions to reach 65 total...
  {
    id: 21,
    text: "You are managing Azure subscriptions for a large organization. You need to control spending and prevent resource overages. What should you implement?",
    type: "single",
    options: ["Resource locks", "Azure Budget and cost alerts", "Azure Policy denials", "Manual approval process"],
    correctAnswer: 1,
    explanation:
      "Azure Budgets allow you to set spending limits and receive alerts before costs exceed thresholds, enabling proactive cost management.",
    domain: "Identity & Governance",
  },
  {
    id: 22,
    text: "Your organization requires that all data be encrypted at rest and in transit. Which encryption methods should you implement?",
    type: "single",
    options: [
      "Storage encryption only",
      "TLS/SSL for transit only",
      "Both storage encryption and TLS/SSL",
      "No encryption needed",
    ],
    correctAnswer: 2,
    explanation:
      "Best practice requires encryption at rest (using storage encryption) and in transit (using TLS/SSL) to protect data throughout its lifecycle.",
    domain: "Storage",
  },
  {
    id: 23,
    text: "You are deploying a containerized application to Azure. You want automatic scaling and orchestration without managing the underlying infrastructure. What should you use?",
    type: "single",
    options: ["Azure Container Instances", "Azure App Service", "Azure Kubernetes Service (AKS)", "Virtual Machines"],
    correctAnswer: 2,
    explanation:
      "Azure Kubernetes Service (AKS) provides managed Kubernetes orchestration with automatic scaling, node management, and simplified container deployment.",
    domain: "Compute",
  },
  {
    id: 24,
    text: "You need to block specific IP addresses from accessing your Azure resources. What should you configure?",
    type: "single",
    options: [
      "Network Security Group (NSG) with deny rule",
      "Azure Firewall",
      "Storage account firewall",
      "Any of the above",
    ],
    correctAnswer: 3,
    explanation:
      "Multiple Azure services support IP-based access control, including NSGs, Azure Firewall, and service-level firewalls.",
    domain: "Networking",
  },
  {
    id: 25,
    text: "Your application logs are critical for troubleshooting. You need to ensure logs are retained for compliance purposes. What should you configure?",
    type: "single",
    options: [
      "Archive logs to storage",
      "Set up log retention policies",
      "Export logs to Event Hub",
      "Delete old logs",
    ],
    correctAnswer: 1,
    explanation:
      "Log retention policies in Azure Monitor and Log Analytics ensure compliance by maintaining logs for required periods while managing storage costs.",
    domain: "Monitoring",
  },
  {
    id: 26,
    text: "You need to grant a developer access to specific resources without giving them subscription-level permissions. What should you use?",
    type: "single",
    options: [
      "Subscription-level roles",
      "Resource group-level RBAC roles",
      "Resource-level RBAC roles",
      "Management groups",
    ],
    correctAnswer: 2,
    explanation:
      "Resource-level RBAC roles provide the most granular access control, limiting permissions to specific resources rather than broader scopes.",
    domain: "Identity & Governance",
  },
  {
    id: 27,
    text: "Your organization has strict data residency requirements. Data must remain in a specific geographic region. What should you verify?",
    type: "single",
    options: [
      "Storage account location",
      "Resource group location",
      "Subscription location",
      "All Azure services support all regions",
    ],
    correctAnswer: 0,
    explanation:
      "Storage account location controls where your data is physically stored, ensuring compliance with data residency requirements.",
    domain: "Storage",
  },
  {
    id: 28,
    text: "You are designing a high-availability solution. You need compute resources distributed across availability zones. What should you use?",
    type: "single",
    options: [
      "Single Virtual Machine",
      "Availability Set",
      "Virtual Machine Scale Set with zones",
      "App Service (Basic tier)",
    ],
    correctAnswer: 2,
    explanation:
      "Virtual Machine Scale Sets with availability zones distribute instances across multiple zones, providing zone-level redundancy and high availability.",
    domain: "Compute",
  },
  {
    id: 29,
    text: "You need to configure DNS name resolution for your Azure resources. What should you use?",
    type: "single",
    options: [
      "Public DNS only",
      "Azure Private DNS zones",
      "Azure public DNS zones",
      "Both public and private DNS zones",
    ],
    correctAnswer: 3,
    explanation:
      "Azure supports both public DNS zones (for internet-facing names) and private DNS zones (for internal resolution), allowing flexible DNS strategies.",
    domain: "Networking",
  },
  {
    id: 30,
    text: "You want to analyze application dependencies and identify performance bottlenecks. What Azure service should you use?",
    type: "single",
    options: ["Azure Monitor only", "Application Insights with Application Map", "Storage Analytics", "Event Hubs"],
    correctAnswer: 1,
    explanation:
      "Application Insights' Application Map visualizes application dependencies and performance metrics, helping identify bottlenecks and failures.",
    domain: "Monitoring",
  },
  {
    id: 31,
    text: "Your organization uses hybrid cloud with on-premises and Azure resources. You need to manage identities centrally. What should you implement?",
    type: "single",
    options: [
      "Separate identity systems",
      "Azure AD Connect for synchronization",
      "Manual user management",
      "Local AD only",
    ],
    correctAnswer: 1,
    explanation:
      "Azure AD Connect synchronizes on-premises Active Directory with Azure AD, enabling centralized identity management for hybrid environments.",
    domain: "Identity & Governance",
  },
  {
    id: 32,
    text: "You need to prevent unauthorized changes to critical Azure resources. What should you use?",
    type: "single",
    options: ["RBAC roles", "Resource locks", "Diagnostic settings", "Access reviews"],
    correctAnswer: 1,
    explanation:
      "Resource locks (CanNotDelete or ReadOnly) prevent accidental or unauthorized modifications to critical resources, providing an additional protection layer.",
    domain: "Compute",
  },
  {
    id: 33,
    text: "Your database requires high availability with automatic failover. Which Azure SQL Database deployment option should you choose?",
    type: "single",
    options: ["Single database", "Elastic pool", "Active geo-replication", "Azure SQL Managed Instance"],
    correctAnswer: 2,
    explanation:
      "Active geo-replication creates readable secondary databases that automatically promote if the primary becomes unavailable, providing automatic failover.",
    domain: "Storage",
  },
  {
    id: 34,
    text: "You need to load balance traffic across multiple instances of your application running in Azure. What should you use?",
    type: "single",
    options: ["Azure Load Balancer", "Application Gateway", "Azure Traffic Manager", "Any of the above"],
    correctAnswer: 3,
    explanation:
      "Azure Load Balancer handles layer 4 traffic, Application Gateway handles layer 7 (application), and Traffic Manager provides geographic routing.",
    domain: "Networking",
  },
  {
    id: 35,
    text: "You need to ensure that resource deployments meet compliance standards automatically. What should you use?",
    type: "single",
    options: [
      "Manual compliance checks",
      "Azure Policy with deny effects",
      "Azure Blueprints",
      "Both Azure Policy and Blueprints",
    ],
    correctAnswer: 3,
    explanation:
      "Azure Policy enforces compliance on individual resources, while Azure Blueprints package policies, templates, and artifacts for consistent deployments.",
    domain: "Identity & Governance",
  },
  {
    id: 36,
    text: "Your application needs to handle variable loads with automatic scaling. Which Azure service provides the best serverless experience?",
    type: "single",
    options: [
      "Virtual Machines",
      "App Service Plan (Basic)",
      "Azure Functions with consumption plan",
      "Dedicated App Service Plan",
    ],
    correctAnswer: 2,
    explanation:
      "Azure Functions with consumption plan automatically scales based on demand and you pay only for execution time, providing true serverless computing.",
    domain: "Compute",
  },
  {
    id: 37,
    text: "You need to monitor user sign-in activities and suspicious behavior. What should you use?",
    type: "single",
    options: [
      "Azure Monitor only",
      "Azure AD Sign-in logs and Azure AD Identity Protection",
      "Application Insights",
      "Diagnostic settings only",
    ],
    correctAnswer: 1,
    explanation:
      "Azure AD Sign-in logs record all authentication attempts, while Identity Protection detects and responds to suspicious sign-in patterns.",
    domain: "Monitoring",
  },
  {
    id: 38,
    text: "You are implementing disaster recovery for a critical database. You need rapid recovery with minimal data loss. What should you use?",
    type: "single",
    options: [
      "Manual backups",
      "Weekly snapshots",
      "Continuous backup with point-in-time recovery",
      "No backup needed",
    ],
    correctAnswer: 2,
    explanation:
      "Continuous backups enable point-in-time recovery, allowing you to restore to any moment within the retention period, minimizing data loss.",
    domain: "Storage",
  },
  {
    id: 39,
    text: "You need to create a virtual network with specific subnets and security requirements. What resource should you configure?",
    type: "single",
    options: ["Resource group", "Availability set", "Virtual Network (VNet)", "Network interface (NIC)"],
    correctAnswer: 2,
    explanation:
      "Virtual Networks are the foundation for networking in Azure, allowing you to define address spaces, create subnets, and implement network security.",
    domain: "Networking",
  },
  {
    id: 40,
    text: "Your organization needs to comply with data protection regulations. Which feature ensures data encryption automatically?",
    type: "single",
    options: [
      "Data Encryption at Rest (automated)",
      "Transparent Data Encryption (TDE)",
      "Network encryption",
      "Application-level encryption only",
    ],
    correctAnswer: 1,
    explanation:
      "Transparent Data Encryption (TDE) automatically encrypts SQL database data at rest without application changes, meeting data protection requirements.",
    domain: "Storage",
  },
  {
    id: 41,
    text: "You need to run batch jobs on a schedule in Azure. What service should you use?",
    type: "single",
    options: [
      "Always-on Virtual Machine",
      "Logic Apps with Schedule trigger",
      "Scheduled task on local computer",
      "Manual execution only",
    ],
    correctAnswer: 1,
    explanation:
      "Logic Apps can be triggered on a schedule and execute workflows, making it suitable for scheduled batch processing without maintaining always-on resources.",
    domain: "Compute",
  },
  {
    id: 42,
    text: "You have multiple Azure resource groups across subscriptions. You need consistent governance. What should you use?",
    type: "single",
    options: [
      "Azure Policy at subscription level",
      "Azure Policy at management group level",
      "Separate policies per resource group",
      "Manual governance",
    ],
    correctAnswer: 1,
    explanation:
      "Management group level policies apply consistently across multiple subscriptions and resource groups, enabling enterprise-wide governance.",
    domain: "Identity & Governance",
  },
  {
    id: 43,
    text: "Your storage account has public blob access enabled, creating a security risk. What should you do?",
    type: "single",
    options: [
      "Delete the storage account",
      "Disable public access and use private endpoints or SAS tokens",
      "Accept the risk",
      "Use storage firewalls only",
    ],
    correctAnswer: 1,
    explanation:
      "Disable public access and use private endpoints for secure connectivity or SAS tokens for time-limited, scoped access to blobs.",
    domain: "Storage",
  },
  {
    id: 44,
    text: "You need to establish a persistent VPN connection between Azure and on-premises. What should you deploy?",
    type: "single",
    options: ["Point-to-site VPN", "Site-to-site VPN Gateway", "Azure Bastion", "Network interface"],
    correctAnswer: 1,
    explanation:
      "Site-to-site VPN Gateway creates a persistent, encrypted connection between your on-premises network and Azure Virtual Network.",
    domain: "Networking",
  },
  {
    id: 45,
    text: "You want to collect custom metrics from your application for monitoring. What should you use?",
    type: "single",
    options: [
      "Storage account metrics",
      "Application Insights custom metrics",
      "Azure Monitor metric alerts",
      "Event Hubs",
    ],
    correctAnswer: 1,
    explanation:
      "Application Insights allows you to track custom metrics and telemetry specific to your application for detailed monitoring.",
    domain: "Monitoring",
  },
  {
    id: 46,
    text: "Your cloud adoption strategy requires managing costs across multiple teams. What should you implement?",
    type: "single",
    options: [
      "Subscription per team",
      "Cost Management and Billing with budgets",
      "Manual cost tracking",
      "No cost management",
    ],
    correctAnswer: 1,
    explanation:
      "Azure Cost Management and Billing provide tools for budgeting, tracking, and analyzing costs across teams and subscriptions.",
    domain: "Identity & Governance",
  },
  {
    id: 47,
    text: "You need to ensure that only specific users can delete resources. What should you implement?",
    type: "single",
    options: [
      "Basic RBAC roles",
      "Custom RBAC role with specific permissions",
      "Resource locks only",
      "No access control",
    ],
    correctAnswer: 1,
    explanation:
      "Custom RBAC roles allow fine-grained permission control, such as granting delete permissions only to specific administrative users.",
    domain: "Identity & Governance",
  },
  {
    id: 48,
    text: "Your application requires both structured and unstructured data storage. What combination should you use?",
    type: "single",
    options: [
      "Azure SQL Database only",
      "Blob Storage only",
      "Azure SQL Database for structured, Blob Storage for unstructured",
      "One service is sufficient",
    ],
    correctAnswer: 2,
    explanation:
      "Azure provides specialized services for different data types: SQL Database for structured data and Blob Storage for unstructured data.",
    domain: "Storage",
  },
  {
    id: 49,
    text: "You need to implement a microservices architecture in Azure. Which service provides the best container orchestration?",
    type: "single",
    options: ["Virtual Machines only", "App Service only", "Azure Kubernetes Service (AKS)", "Storage accounts"],
    correctAnswer: 2,
    explanation:
      "Azure Kubernetes Service provides production-grade Kubernetes container orchestration for microservices architectures.",
    domain: "Compute",
  },
  {
    id: 50,
    text: "Your organization processes sensitive personal data. What should you implement for network isolation?",
    type: "single",
    options: [
      "Public internet access",
      "Network Security Groups only",
      "Private endpoints and service endpoints",
      "No network isolation needed",
    ],
    correctAnswer: 2,
    explanation:
      "Private endpoints and service endpoints provide network isolation, ensuring sensitive data traffic doesn't traverse the public internet.",
    domain: "Networking",
  },
  {
    id: 51,
    text: "You need to troubleshoot VM performance issues. Which metric should you check first?",
    type: "single",
    options: ["Network packets", "CPU and Memory utilization", "Storage IOPS", "All equally important"],
    correctAnswer: 1,
    explanation:
      "CPU and Memory utilization are the primary indicators of VM performance issues and should be checked first during troubleshooting.",
    domain: "Monitoring",
  },
  {
    id: 52,
    text: "You need to ensure database availability during maintenance windows. What should you use?",
    type: "single",
    options: [
      "Single database instance",
      "Database replicas with automatic failover",
      "Manual failover procedures",
      "Accept downtime",
    ],
    correctAnswer: 1,
    explanation:
      "Database replicas with automatic failover ensure applications remain available during maintenance by redirecting traffic to replicas.",
    domain: "Storage",
  },
  {
    id: 53,
    text: "Your organization must implement encryption for all data transfers to Azure services. What protocol should you mandate?",
    type: "single",
    options: ["HTTP", "HTTPS/TLS", "FTP", "Telnet"],
    correctAnswer: 1,
    explanation:
      "HTTPS/TLS provides encryption for data in transit, protecting data from interception during transfer to Azure services.",
    domain: "Storage",
  },
  {
    id: 54,
    text: "You need to automate Azure resource deployments through a CI/CD pipeline. What should you use?",
    type: "single",
    options: [
      "Manual portal deployments",
      "ARM Templates with Azure DevOps",
      "Infrastructure as Code with CI/CD",
      "Local PowerShell scripts",
    ],
    correctAnswer: 2,
    explanation:
      "Infrastructure as Code (ARM Templates, Bicep, or Terraform) integrated with CI/CD pipelines enables automated, consistent resource deployments.",
    domain: "Compute",
  },
  {
    id: 55,
    text: "You need to connect your VNet to an on-premises network with the lowest latency. What should you implement?",
    type: "single",
    options: [
      "Site-to-site VPN (lower cost)",
      "ExpressRoute (highest performance)",
      "Public internet connection",
      "Azure Bastion",
    ],
    correctAnswer: 1,
    explanation:
      "ExpressRoute provides dedicated private connections with guaranteed bandwidth and consistently low latency compared to VPN.",
    domain: "Networking",
  },
  {
    id: 56,
    text: "Your application needs real-time event processing from multiple sources. What service should you use?",
    type: "single",
    options: ["Azure Storage Tables", "Event Hubs with event processing", "Blob Storage", "SQL Database only"],
    correctAnswer: 1,
    explanation:
      "Azure Event Hubs provides high-throughput, low-latency event ingestion and processing for real-time streaming scenarios.",
    domain: "Compute",
  },
  {
    id: 57,
    text: "You need to prevent certain users from accessing specific resources even if they have subscription-level permissions. What should you use?",
    type: "single",
    options: ["Resource locks", "Deny assignments with RBAC", "Network Security Groups", "Azure Policy only"],
    correctAnswer: 1,
    explanation:
      "Deny assignments in RBAC explicitly deny permissions, overriding allow assignments and providing a final security layer.",
    domain: "Identity & Governance",
  },
  {
    id: 58,
    text: "You are migrating workloads to Azure. You need to assess current on-premises resources. What Azure service helps with migration planning?",
    type: "single",
    options: ["Azure Migrate", "Azure Advisor", "Azure Resource Mover", "Manually assess"],
    correctAnswer: 0,
    explanation:
      "Azure Migrate discovers, assesses, and helps migrate on-premises servers, databases, and web apps to Azure.",
    domain: "Compute",
  },
  {
    id: 59,
    text: "Your resource groups have different compliance requirements. What should you use to track this?",
    type: "single",
    options: [
      "Manually track in spreadsheet",
      "Azure Tags for resource organization",
      "Resource naming only",
      "Subscriptions only",
    ],
    correctAnswer: 1,
    explanation:
      "Azure Tags provide metadata to organize and track resources by compliance requirements, cost centers, or other classifications.",
    domain: "Identity & Governance",
  },
  {
    id: 60,
    text: "You need to implement role-based access control (RBAC) with the principle of least privilege. What should you do?",
    type: "single",
    options: [
      "Assign Owner role to everyone",
      "Assign specific roles with minimum required permissions",
      "No access control",
      "Assign same role to everyone",
    ],
    correctAnswer: 1,
    explanation:
      "The principle of least privilege requires assigning only the minimum permissions necessary for users to perform their roles.",
    domain: "Identity & Governance",
  },
  {
    id: 61,
    text: "Your application has storage scaling requirements. Which storage account replication option provides the best performance?",
    type: "single",
    options: [
      "LRS (Lowest cost)",
      "ZRS (Zone redundancy)",
      "GRS (Geographic redundancy)",
      "All provide same performance",
    ],
    correctAnswer: 2,
    explanation:
      "While ZRS provides zone redundancy with good performance, GRS provides geographic redundancy for maximum protection with acceptable performance.",
    domain: "Storage",
  },
  {
    id: 62,
    text: "You need to monitor application health and automatically remediate common issues. What should you configure?",
    type: "single",
    options: [
      "Manual monitoring only",
      "Application Insights with automated responses",
      "Alert rules with action groups",
      "Log Analytics only",
    ],
    correctAnswer: 2,
    explanation:
      "Azure Monitor alert rules can trigger action groups that execute automated remediation tasks when conditions are met.",
    domain: "Monitoring",
  },
  {
    id: 63,
    text: "Your organization requires audit trails for all access to sensitive resources. What should you implement?",
    type: "single",
    options: [
      "No logging",
      "Azure AD audit logs and Azure Monitor diagnostic logs",
      "Storage account logs only",
      "Manual record keeping",
    ],
    correctAnswer: 1,
    explanation:
      "Azure AD audit logs track identity operations while Azure Monitor diagnostic logs track resource-level activities, providing comprehensive audit trails.",
    domain: "Monitoring",
  },
  {
    id: 64,
    text: "You need to create a development environment that mirrors production. What should you use?",
    type: "single",
    options: [
      "Separate manual setup",
      "Infrastructure as Code (ARM Templates, Bicep, Terraform)",
      "Copy production VMs",
      "Shared infrastructure",
    ],
    correctAnswer: 1,
    explanation:
      "Infrastructure as Code ensures development environments are identical to production, improving reliability and reducing deployment issues.",
    domain: "Compute",
  },
  {
    id: 65,
    text: "Your organization has multiple business units with different billing requirements. How should you organize Azure resources?",
    type: "single",
    options: [
      "One subscription for all",
      "Separate subscriptions per business unit with management groups",
      "One resource group for all",
      "No organization needed",
    ],
    correctAnswer: 1,
    explanation:
      "Separate subscriptions per business unit with management groups enable independent billing, access control, and governance policies.",
    domain: "Monitoring",
  },
]
