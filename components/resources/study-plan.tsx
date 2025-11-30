"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Calendar } from "lucide-react"

export default function StudyPlan() {
  const plans = [
    {
      duration: "30-Day",
      weeks: 4,
      pace: "Intensive",
      studyPerDay: "2-3 hours",
      modules: [
        { week: 1, focus: "Identity & Governance (Modules 1)", topics: 8 },
        { week: 2, focus: "Storage & Compute (Modules 2-3)", topics: 16 },
        { week: 3, focus: "Networking & Monitoring (Modules 4-5)", topics: 14 },
        { week: 4, focus: "Full practice exams & review", topics: "Multiple" },
      ],
    },
    {
      duration: "60-Day",
      weeks: 8,
      pace: "Moderate",
      studyPerDay: "1-2 hours",
      modules: [
        { week: 1, focus: "Identity & Governance fundamentals", topics: 4 },
        { week: 2, focus: "Identity & Governance advanced", topics: 4 },
        { week: 3, focus: "Storage fundamentals", topics: 4 },
        { week: 4, focus: "Storage & Compute intro", topics: 3 },
        { week: 5, focus: "Compute & Networking", topics: 7 },
        { week: 6, focus: "Networking & Monitoring", topics: 7 },
        { week: "7-8", focus: "Full practice exams, review weak areas", topics: "Multiple" },
      ],
    },
  ]

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-8">Study Plans</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {plans.map((plan, idx) => (
          <Card key={idx} className="bg-gradient-to-br from-primary/10 to-accent/10 border-border/40 p-8 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">{plan.duration}</h3>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-primary" />
                <span className="text-foreground/70">{plan.weeks} weeks</span>
              </div>
              <p className="text-foreground/70">
                <strong>Pace:</strong> {plan.pace}
              </p>
              <p className="text-foreground/70">
                <strong>Daily commitment:</strong> {plan.studyPerDay}
              </p>
            </div>

            <div className="space-y-3 mb-8 flex-1">
              {plan.modules.map((week, widx) => (
                <div key={widx} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">
                      Week {week.week}: {week.focus}
                    </p>
                    <p className="text-xs text-foreground/60">{week.topics} topics</p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90">Download {plan.duration} Plan</Button>
          </Card>
        ))}
      </div>
    </section>
  )
}
