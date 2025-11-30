"use client"

import { CheckCircle, Zap, Target, BarChart3, BookMarked, Award } from "lucide-react"

const features = [
  {
    icon: CheckCircle,
    title: "Comprehensive Coverage",
    description: "All 5 AZ-104 exam domains with detailed explanations and real-world scenarios.",
  },
  {
    icon: Zap,
    title: "Interactive Learning",
    description: "Step-by-step guides with Azure CLI commands, PowerShell examples, and portal navigation.",
  },
  {
    icon: Target,
    title: "Focused Practice",
    description: "Topic-specific practice tests to reinforce weak areas and boost confidence.",
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description: "Track progress with detailed performance metrics and domain-wise breakdowns.",
  },
  {
    icon: BookMarked,
    title: "Smart Resources",
    description: "Study plans, downloadable notes, and curated Azure documentation references.",
  },
  {
    icon: Award,
    title: "Certification Ready",
    description: "Practice with real exam patterns and get instant feedback on every answer.",
  },
]

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Why Choose This Platform?</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Everything you need to pass AZ-104 exam on your first attempt
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-8 border border-border/40 hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
