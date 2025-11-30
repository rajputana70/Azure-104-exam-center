"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ExamInterface from "@/components/exam/exam-interface"
import ExamStart from "@/components/exam/exam-start"
import DomainSelector from "@/components/exam/domain-selector"

export default function ExamPage() {
  const [examMode, setExamMode] = useState<"mode-select" | "domain-select" | "exam-running">("mode-select")
  const [selectedDomains, setSelectedDomains] = useState<string[]>([])

  const handleModeSelect = (mode: "full" | "domain") => {
    if (mode === "full") {
      setSelectedDomains([])
      setExamMode("exam-running")
    } else {
      setExamMode("domain-select")
    }
  }

  const handleDomainsSelect = (domains: string[]) => {
    setSelectedDomains(domains)
    setExamMode("exam-running")
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-muted/30">
        {examMode === "mode-select" && <ExamStart onModeSelect={handleModeSelect} />}
        {examMode === "domain-select" && (
          <DomainSelector onSelect={handleDomainsSelect} onBack={() => setExamMode("mode-select")} />
        )}
        {examMode === "exam-running" && <ExamInterface selectedDomains={selectedDomains} />}
      </main>
      <Footer />
    </>
  )
}
