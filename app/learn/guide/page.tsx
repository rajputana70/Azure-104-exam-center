"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, Target, Zap, BarChart3, Trophy, ExternalLink } from "lucide-react"

export default function LearningGuidePage() {
  const officialLearningPaths = [
    {
      domain: "Manage Azure Identities & Governance",
      description: "Official Microsoft Learn path for identities and governance",
      link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-identities-governance/",
      estimatedHours: "8-10",
    },
    {
      domain: "Implement & Manage Storage",
      description: "Official Microsoft Learn path for storage solutions",
      link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-storage/",
      estimatedHours: "7-9",
    },
    {
      domain: "Deploy & Manage Compute Resources",
      description: "Official Microsoft Learn path for compute resources",
      link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/",
      estimatedHours: "9-11",
    },
    {
      domain: "Configure & Manage Virtual Networks",
      description: "Official Microsoft Learn path for virtual networks",
      link: "https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/",
      estimatedHours: "8-10",
    },
    {
      domain: "Monitor & Maintain Azure Resources",
      description: "Official Microsoft Learn path for monitoring and backup",
      link: "https://learn.microsoft.com/en-us/training/paths/az-104-monitor-backup-resources/",
      estimatedHours: "6-8",
    },
  ]

  const studyPlans = [
    {
      duration: "4 Weeks (Intensive)",
      pace: "20 hours/week",
      description: "Fast-track preparation for experienced Azure users",
      schedule: [
        "Week 1: Identities & Governance + Storage",
        "Week 2: Compute Resources + Networking",
        "Week 3: Monitoring + Practice Exams",
        "Week 4: Review weak areas + Final Practice",
      ],
    },
    {
      duration: "8 Weeks (Standard)",
      pace: "10 hours/week",
      description: "Recommended pace for most learners",
      schedule: [
        "Weeks 1-2: Identities & Governance",
        "Weeks 3-4: Storage & Compute",
        "Weeks 5-6: Networking & Monitoring",
        "Weeks 7-8: Practice Exams & Review",
      ],
    },
    {
      duration: "12 Weeks (Comprehensive)",
      pace: "6-7 hours/week",
      description: "Deep learning with hands-on labs",
      schedule: [
        "Weeks 1-3: Module 1 (Identities)",
        "Weeks 4-6: Module 2 & 3 (Storage & Compute)",
        "Weeks 7-9: Module 4 & 5 (Networking & Monitoring)",
        "Weeks 10-12: Practice exams, labs, review",
      ],
    },
  ]

  const learningTips = [
    {
      icon: BookOpen,
      title: "Read & Understand First",
      description:
        "Start by reading the module explanations and key points. Understanding concepts is more important than memorizing.",
    },
    {
      icon: Zap,
      title: "Hands-On Practice",
      description:
        "Create Azure resources and practice the CLI commands. Real experience reinforces theoretical knowledge.",
    },
    {
      icon: Target,
      title: "Practice Questions Daily",
      description:
        "Attempt at least 10-15 practice questions daily. Focus on understanding explanations, not just getting answers right.",
    },
    {
      icon: BarChart3,
      title: "Track Your Progress",
      description:
        "Monitor your dashboard progress and identify weak areas. Spend extra time on domains where you score below 70%.",
    },
    {
      icon: Trophy,
      title: "Take Full Practice Exams",
      description: "Complete full 65-question exams under timed conditions. This simulates the real exam experience.",
    },
    {
      icon: Clock,
      title: "Manage Your Time",
      description:
        "Allocate 2 minutes per question in exams. The practice exam timer helps you build time management skills.",
    },
  ]

  const resources = [
    {
      title: "Official Microsoft Learn",
      description: "Free, official Azure learning paths from Microsoft",
      link: "https://learn.microsoft.com/en-us/azure/",
    },
    {
      title: "Azure Documentation",
      description: "Complete technical documentation for all Azure services",
      link: "https://docs.microsoft.com/en-us/azure/",
    },
    {
      title: "Azure CLI Documentation",
      description: "Reference for Azure Command Line Interface commands",
      link: "https://docs.microsoft.com/cli/azure/",
    },
    {
      title: "Azure REST API",
      description: "API reference for programmatic Azure management",
      link: "https://docs.microsoft.com/rest/api/azure/",
    },
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">AZ-104 Learning Guide</h1>
            <p className="text-lg text-foreground/70">
              Complete strategies and resources for passing the Azure Administrator exam
            </p>
          </div>

          {/* Official Microsoft Learn Paths */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Official Microsoft Learn Paths</h2>
            <p className="text-foreground/70 mb-6">
              Access the complete official certification paths directly from Microsoft Learn. These are the
              authoritative resources for AZ-104 preparation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {officialLearningPaths.map((path, idx) => (
                <Card
                  key={idx}
                  className="p-6 border-primary/20 hover:border-primary/60 transition bg-gradient-to-br from-primary/5 to-accent/5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-lg flex-1">{path.domain}</h3>
                    <ExternalLink className="text-primary flex-shrink-0 ml-2" size={20} />
                  </div>
                  <p className="text-sm text-foreground/70 mb-4">{path.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {path.estimatedHours} hours
                    </span>
                  </div>
                  <a href={path.link} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-primary hover:bg-primary/90">View on Microsoft Learn</Button>
                  </a>
                </Card>
              ))}
            </div>
          </section>

          {/* Study Plans */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Study Plans & Schedules</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {studyPlans.map((plan, idx) => (
                <Card key={idx} className="p-6 border-border/40 hover:border-primary/40 transition">
                  <h3 className="text-lg font-bold mb-2">{plan.duration}</h3>
                  <p className="text-sm text-primary font-semibold mb-2">{plan.pace}</p>
                  <p className="text-sm text-foreground/70 mb-4">{plan.description}</p>
                  <ul className="space-y-2 mb-6">
                    {plan.schedule.map((item, i) => (
                      <li key={i} className="text-xs text-foreground/60 flex gap-2">
                        <span className="text-accent flex-shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-transparent" variant="outline">
                    Start Plan
                  </Button>
                </Card>
              ))}
            </div>
          </section>

          {/* Learning Tips */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Effective Learning Strategies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learningTips.map((tip, idx) => {
                const Icon = tip.icon
                return (
                  <Card key={idx} className="p-6 border-border/40">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon size={24} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-2">{tip.title}</h3>
                        <p className="text-sm text-foreground/70">{tip.description}</p>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>

          {/* Exam Tips */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Exam Day Tips</h2>
            <Card className="p-8 border-border/40 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-primary font-bold text-lg flex-shrink-0">1</span>
                  <div>
                    <h3 className="font-semibold mb-1">Arrive Early</h3>
                    <p className="text-sm text-foreground/70">
                      Arrive 15 minutes early to familiarize yourself with the testing environment.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-primary font-bold text-lg flex-shrink-0">2</span>
                  <div>
                    <h3 className="font-semibold mb-1">Read Carefully</h3>
                    <p className="text-sm text-foreground/70">
                      Read each question completely. Keywords like "NOT," "EXCEPT," or "PRIMARILY" change the meaning.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-primary font-bold text-lg flex-shrink-0">3</span>
                  <div>
                    <h3 className="font-semibold mb-1">Manage Time Wisely</h3>
                    <p className="text-sm text-foreground/70">
                      Budget roughly 2 minutes per question. Skip difficult questions initially and return to them.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-primary font-bold text-lg flex-shrink-0">4</span>
                  <div>
                    <h3 className="font-semibold mb-1">Eliminate Distractors</h3>
                    <p className="text-sm text-foreground/70">
                      Eliminate obviously wrong answers first, then compare remaining options.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-primary font-bold text-lg flex-shrink-0">5</span>
                  <div>
                    <h3 className="font-semibold mb-1">Review if Time Permits</h3>
                    <p className="text-sm text-foreground/70">
                      If you finish early, review your answers but don't second-guess yourself excessively.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Resources */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Additional Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((resource, idx) => (
                <Card key={idx} className="p-6 border-border/40 hover:border-primary/40 transition">
                  <h3 className="font-bold mb-2">{resource.title}</h3>
                  <p className="text-sm text-foreground/70 mb-4">{resource.description}</p>
                  <a href={resource.link} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-transparent" variant="outline">
                      Visit Resource
                    </Button>
                  </a>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
