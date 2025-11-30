"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { CheckCircle, XCircle, Download, RotateCcw } from "lucide-react"
import { examQuestions, type ExamQuestion } from "@/data/exam-questions"

interface ExamResultsProps {
  answers: Record<number, number>
  examQuestions?: ExamQuestion[]
}

export default function ExamResults({ answers, examQuestions: filteredExamQuestions }: ExamResultsProps) {
  const questionsToEvaluate = filteredExamQuestions || examQuestions
  const totalQuestions = questionsToEvaluate.length
  const answeredQuestions = Object.keys(answers).length
  const correctAnswers = questionsToEvaluate.filter((q, idx) => {
    if (!(idx in answers)) return false
    const selected = answers[idx]
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.includes(selected)
    }
    return selected === q.correctAnswer
  }).length

  const score = Math.round((correctAnswers / totalQuestions) * 1000) / 10
  const passed = score >= 70
  const percentage = Math.round((correctAnswers / totalQuestions) * 100)

  // Domain-wise breakdown
  const domainStats = questionsToEvaluate.reduce(
    (acc, q, idx) => {
      const domain = q.domain
      if (!acc[domain]) {
        acc[domain] = { total: 0, correct: 0 }
      }
      acc[domain].total++
      if (idx in answers) {
        const selected = answers[idx]
        if (Array.isArray(q.correctAnswer)) {
          if (q.correctAnswer.includes(selected)) acc[domain].correct++
        } else if (selected === q.correctAnswer) {
          acc[domain].correct++
        }
      }
      return acc
    },
    {} as Record<string, { total: number; correct: number }>,
  )

  const chartData = Object.entries(domainStats).map(([domain, stats]) => ({
    name: domain.split(" ")[0],
    correct: stats.correct,
    total: stats.total,
    percentage: Math.round((stats.correct / stats.total) * 100),
  }))

  const pieData = [
    { name: "Correct", value: correctAnswers, color: "#00B7C3" },
    { name: "Incorrect", value: totalQuestions - correctAnswers, color: "#EF4444" },
  ]

  const isDomainExam = filteredExamQuestions && filteredExamQuestions.length < examQuestions.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Score Card */}
        <Card
          className={`border-2 p-8 ${
            passed
              ? "bg-gradient-to-br from-accent/20 to-primary/20 border-accent"
              : "bg-gradient-to-br from-destructive/20 to-red-200/20 border-destructive"
          }`}
        >
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              {passed ? (
                <CheckCircle className="w-16 h-16 text-accent" />
              ) : (
                <XCircle className="w-16 h-16 text-destructive" />
              )}
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-2">{passed ? "Great Job!" : "Keep Practicing"}</h2>
              <p className="text-foreground/70 max-w-xl mx-auto">
                {isDomainExam
                  ? passed
                    ? "You performed well on this domain practice. Review weaker areas and continue practicing."
                    : "Review this domain's topics and practice again to improve your score."
                  : passed
                    ? "You passed the exam! Keep practicing to improve your score even further."
                    : "You did not pass this time. Review the topics and try again."}
              </p>
            </div>
            <div className="flex justify-center gap-8 pt-4">
              <div>
                <p className="text-5xl font-bold text-primary">{score}</p>
                <p className="text-sm text-foreground/60 mt-2">Your Score (out of 1000)</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-accent">{percentage}%</p>
                <p className="text-sm text-foreground/60 mt-2">Questions Correct</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-primary">
                  {correctAnswers}/{totalQuestions}
                </p>
                <p className="text-sm text-foreground/60 mt-2">Correct Answers</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-card border-border/40 p-6">
            <h3 className="font-semibold mb-6">Performance Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-card border-border/40 p-6">
            <h3 className="font-semibold mb-6">Domain Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="percentage" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Domain Stats */}
        <Card className="bg-card border-border/40 p-6">
          <h3 className="font-semibold mb-6">Detailed Results by Domain</h3>
          <div className="space-y-4">
            {chartData.map((domain, idx) => (
              <div key={idx} className="flex items-center gap-4 pb-4 border-b border-border/40 last:border-0">
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{domain.name}</h4>
                  <p className="text-sm text-foreground/60">
                    {domain.correct} out of {domain.total} correct
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{domain.percentage}%</p>
                </div>
                <div className="w-24">
                  <div className="bg-muted rounded-full h-2 overflow-hidden">
                    <div className="bg-primary h-full transition-all" style={{ width: `${domain.percentage}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Answer Review */}
        <Card className="bg-card border-border/40 p-6">
          <h3 className="font-semibold mb-6">Review Your Answers</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {questionsToEvaluate.map((q, idx) => {
              const isCorrect =
                idx in answers &&
                (Array.isArray(q.correctAnswer)
                  ? q.correctAnswer.includes(answers[idx])
                  : answers[idx] === q.correctAnswer)
              const isAnswered = idx in answers

              return (
                <div key={idx} className="border border-border/40 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start gap-3 flex-1">
                      {isAnswered &&
                        (isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        ))}
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{q.text}</p>
                        <p className="text-xs text-foreground/60 mt-1">{q.domain}</p>
                      </div>
                    </div>
                  </div>
                  {isAnswered && (
                    <div className="ml-8 text-xs space-y-1 text-foreground/70">
                      <p>
                        <span className="font-semibold">Your answer:</span> {q.options[answers[idx]]}
                      </p>
                      <p>
                        <span className="font-semibold">Correct answer:</span>{" "}
                        {Array.isArray(q.correctAnswer) ? q.options[q.correctAnswer[0]] : q.options[q.correctAnswer]}
                      </p>
                      <p>
                        <span className="font-semibold">Explanation:</span> {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-center pt-4 flex-wrap">
          <Button asChild className="bg-primary hover:bg-primary/90 flex items-center gap-2">
            <Link href="/exam">
              <RotateCcw size={20} />
              {isDomainExam ? "Practice Again" : "Retake Exam"}
            </Link>
          </Button>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Download size={20} />
            Download Results
          </Button>
          <Button asChild variant="outline">
            <Link href="/learn">Review Learning Materials</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
