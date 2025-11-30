"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ExamQuestion from "./exam-question"
import ExamResults from "./exam-results"
import { Clock, AlertCircle, ChevronRight } from "lucide-react"
import { examQuestions } from "@/data/exam-questions"

interface ExamInterfaceProps {
  selectedDomains?: string[]
}

export default function ExamInterface({ selectedDomains = [] }: ExamInterfaceProps) {
  const filteredQuestions =
    selectedDomains.length > 0 ? examQuestions.filter((q) => selectedDomains.includes(q.domain)) : examQuestions

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const totalTime = selectedDomains.length > 0 ? filteredQuestions.length * 90 : 120 * 60
  const [timeLeft, setTimeLeft] = useState(totalTime)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (timeLeft <= 0) {
      setSubmitted(true)
      return
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswer = (optionIndex: number) => {
    setAnswers({
      ...answers,
      [currentQuestion]: optionIndex,
    })
  }

  const handleNext = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    if (Object.keys(answers).length < filteredQuestions.length) {
      if (!confirm("You have not answered all questions. Are you sure you want to submit?")) {
        return
      }
    }
    setSubmitted(true)
  }

  if (submitted) {
    return <ExamResults answers={answers} examQuestions={filteredQuestions} />
  }

  const isTimeWarning = timeLeft < 300
  const currentQuestionData = filteredQuestions[currentQuestion]
  const answeredCount = Object.keys(answers).length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide mb-1">Question</p>
                  <h2 className="text-3xl font-bold text-primary">
                    {String(currentQuestion + 1).padStart(2, "0")}
                    <span className="text-foreground/40 font-normal">
                      {" "}
                      / {String(filteredQuestions.length).padStart(2, "0")}
                    </span>
                  </h2>
                </div>
                <div
                  className={`flex items-center gap-3 px-6 py-3 rounded-lg border-2 font-mono text-lg font-bold ${
                    isTimeWarning
                      ? "bg-destructive/10 border-destructive text-destructive"
                      : "bg-primary/10 border-primary text-primary"
                  }`}
                >
                  <Clock size={24} />
                  <span>{formatTime(timeLeft)}</span>
                </div>
              </div>
            </div>

            {isTimeWarning && (
              <Card className="bg-destructive/10 border-destructive/30 p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">Time is running out! Make sure to review your answers.</p>
              </Card>
            )}

            <ExamQuestion
              question={currentQuestionData}
              selectedAnswer={answers[currentQuestion] ?? -1}
              onAnswer={handleAnswer}
              questionNumber={currentQuestion + 1}
            />

            <div className="flex gap-4 justify-between">
              <Button variant="outline" onClick={handlePrev} disabled={currentQuestion === 0}>
                Previous
              </Button>

              <div className="flex gap-2">
                {currentQuestion < filteredQuestions.length - 1 && (
                  <Button onClick={handleNext} className="bg-primary hover:bg-primary/90">
                    Next
                  </Button>
                )}
                {currentQuestion === filteredQuestions.length - 1 && (
                  <Button onClick={handleSubmit} className="bg-accent hover:bg-accent/90">
                    Submit Exam
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-20 space-y-4">
            {/* Progress Summary Card */}
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 p-5">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide mb-2">Progress</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">{answeredCount}</span>
                    <span className="text-sm text-foreground/60">of {filteredQuestions.length} answered</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                    style={{ width: `${(answeredCount / filteredQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Completion Percentage */}
                <div className="text-center">
                  <span className="text-sm font-semibold text-primary">
                    {Math.round((answeredCount / filteredQuestions.length) * 100)}% Complete
                  </span>
                </div>
              </div>
            </Card>

            {/* Questions Navigator */}
            <Card className="bg-card border-border/40 p-5">
              <div className="space-y-3">
                <h3 className="font-semibold text-sm uppercase tracking-wide text-foreground/70">Question Navigator</h3>

                {/* Questions Grid - UNIQUE DESIGN */}
                <div className="grid grid-cols-8 lg:grid-cols-7 gap-2">
                  {filteredQuestions.map((_, idx) => {
                    const isAnswered = idx in answers
                    const isCurrent = idx === currentQuestion
                    const questionNum = idx + 1

                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentQuestion(idx)}
                        className={`aspect-square relative group overflow-hidden rounded-lg font-semibold transition-all duration-300 flex items-center justify-center text-sm transform hover:scale-110 ${
                          isCurrent
                            ? "bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg ring-2 ring-primary/50 scale-110"
                            : isAnswered
                              ? "bg-gradient-to-br from-accent to-accent/60 text-accent-foreground shadow-md hover:shadow-lg"
                              : "bg-gradient-to-br from-muted to-muted/60 text-muted-foreground border border-muted-foreground/30 hover:border-primary/50 hover:shadow-md"
                        }`}
                        title={`Question ${questionNum}${isAnswered ? " (Answered)" : ""}`}
                      >
                        {/* Background animation glow effect for current question */}
                        {isCurrent && (
                          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse" />
                        )}

                        {/* Checkmark for answered questions */}
                        {isAnswered && !isCurrent && (
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="text-xs font-bold">✓</div>
                          </div>
                        )}

                        {/* Question number with unique styling */}
                        <span className={`relative z-10 font-bold ${isCurrent ? "text-base" : "text-sm"}`}>
                          {String(questionNum).padStart(2, "0")}
                        </span>

                        {/* Animated border effect on hover */}
                        <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/30 transition-all duration-300" />
                      </button>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="mt-5 pt-4 border-t border-border/40 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 bg-primary rounded-sm shadow-sm" />
                    <span className="text-xs text-foreground/70">Current Question</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 bg-accent/80 rounded-sm" />
                    <span className="text-xs text-foreground/70">Answered ({answeredCount})</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 bg-muted rounded-sm border border-muted-foreground/20" />
                    <span className="text-xs text-foreground/70">
                      Not Answered ({filteredQuestions.length - answeredCount})
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Time Warning Card */}
            {isTimeWarning && (
              <Card className="bg-destructive/10 border-destructive/30 p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-destructive mb-1">Time Warning</p>
                    <p className="text-xs text-destructive/80">Less than 5 minutes remaining</p>
                  </div>
                </div>
              </Card>
            )}

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              Submit Exam
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
