"use client"

import { Card } from "@/components/ui/card"

interface Question {
  id: number
  text: string
  type: "single" | "multiple" | "scenario"
  options: string[]
  correctAnswer: number | number[]
  explanation: string
  domain: string
}

interface ExamQuestionProps {
  question: Question
  selectedAnswer: number
  onAnswer: (index: number) => void
  questionNumber: number
}

export default function ExamQuestion({ question, selectedAnswer, onAnswer, questionNumber }: ExamQuestionProps) {
  return (
    <Card className="bg-card border-border/40 p-8 space-y-6">
      <div>
        <div className="flex justify-between items-start mb-4 pb-4 border-b border-border/40">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm">
              {String(questionNumber).padStart(2, "0")}
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {question.domain}
            </span>
          </div>
          <span className="text-xs font-semibold text-foreground/60 bg-muted px-3 py-1 rounded uppercase tracking-wide">
            {question.type === "single"
              ? "Single Choice"
              : question.type === "multiple"
                ? "Multiple Choice"
                : "Scenario Based"}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-balance leading-relaxed">{question.text}</h3>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedAnswer === index
                ? "bg-primary/10 border-primary text-foreground"
                : "bg-muted/30 border-border hover:border-primary/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  selectedAnswer === index ? "bg-primary border-primary" : "border-border hover:border-primary/50"
                }`}
              >
                {selectedAnswer === index && <div className="w-3 h-3 bg-primary-foreground rounded-full" />}
              </div>
              <span className="text-balance">{option}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <p className="text-sm text-foreground/70">
          <span className="font-semibold text-accent">Tip:</span> Read each option carefully. Some questions may have
          subtle differences that significantly impact the correct answer.
        </p>
      </div>
    </Card>
  )
}
