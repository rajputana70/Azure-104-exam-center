"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle, XCircle } from "lucide-react"

export default function ExamHistory() {
  const history = [
    { date: "Nov 28, 2025", score: 82, status: "passed" },
    { date: "Nov 25, 2025", score: 76, status: "passed" },
    { date: "Nov 22, 2025", score: 68, status: "failed" },
    { date: "Nov 19, 2025", score: 71, status: "passed" },
    { date: "Nov 16, 2025", score: 65, status: "failed" },
  ]

  return (
    <Card className="bg-card border-border/40 p-6">
      <h3 className="text-xl font-semibold mb-6">Recent Exams</h3>
      <div className="space-y-3">
        {history.map((exam, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-3">
              {exam.status === "passed" ? (
                <CheckCircle className="w-5 h-5 text-accent" />
              ) : (
                <XCircle className="w-5 h-5 text-destructive" />
              )}
              <div>
                <p className="text-sm font-semibold">{exam.date}</p>
              </div>
            </div>
            <p className={`font-bold ${exam.status === "passed" ? "text-accent" : "text-destructive"}`}>
              {exam.score}%
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
        <p className="text-xs text-foreground/70">
          <span className="font-semibold text-primary">Average Score:</span> 72.4%
        </p>
        <p className="text-xs text-foreground/70 mt-1">
          <span className="font-semibold text-primary">Best Score:</span> 82%
        </p>
      </div>
    </Card>
  )
}
