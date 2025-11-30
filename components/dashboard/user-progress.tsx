"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, BookOpen, Award, TrendingUp } from "lucide-react"

export default function UserProgress() {
  const stats = [
    {
      icon: BookOpen,
      label: "Modules Completed",
      value: "3/5",
      percentage: 60,
      color: "text-primary",
    },
    {
      icon: BarChart3,
      label: "Average Exam Score",
      value: "76%",
      percentage: 76,
      color: "text-accent",
    },
    {
      icon: Award,
      label: "Practice Exams Taken",
      value: "5",
      percentage: 100,
      color: "text-primary",
    },
    {
      icon: TrendingUp,
      label: "Study Streak",
      value: "12 days",
      percentage: 80,
      color: "text-accent",
    },
  ]

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-border/40 p-8">
      <h2 className="text-2xl font-semibold mb-8">Your Progress</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-card rounded-lg p-6 border border-border/40">
            <div className="flex items-start justify-between mb-4">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <span className="text-xs font-semibold text-foreground/60 bg-muted px-2 py-1 rounded">
                {stat.percentage}%
              </span>
            </div>
            <p className="text-foreground/70 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
            <div className="w-full bg-muted rounded-full h-2 mt-4 overflow-hidden">
              <div className="bg-primary h-full transition-all" style={{ width: `${stat.percentage}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <Button className="bg-primary hover:bg-primary/90">Continue Learning</Button>
        <Button variant="outline">Take Practice Exam</Button>
      </div>
    </Card>
  )
}
