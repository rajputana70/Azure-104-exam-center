"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Clock, BookOpen, BarChart3, CheckCircle } from "lucide-react"

interface ExamStartProps {
  onModeSelect: (mode: "full" | "domain") => void
}

export default function ExamStart({ onModeSelect }: ExamStartProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold">AZ-104 Practice Exam</h1>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Test your knowledge with a comprehensive exam simulating the real Microsoft Azure Administrator
            certification test.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6 border-border/40 bg-card">
            <div className="flex items-center gap-3 mb-2">
              <BarChart3 className="w-6 h-6 text-primary" />
              <span className="font-semibold">65 Questions</span>
            </div>
            <p className="text-sm text-foreground/60">Comprehensive coverage of all domains</p>
          </Card>
          <Card className="p-6 border-border/40 bg-card">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-6 h-6 text-accent" />
              <span className="font-semibold">120 Minutes</span>
            </div>
            <p className="text-sm text-foreground/60">Same as actual exam</p>
          </Card>
          <Card className="p-6 border-border/40 bg-card">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-6 h-6 text-primary" />
              <span className="font-semibold">Detailed Feedback</span>
            </div>
            <p className="text-sm text-foreground/60">Explanations for all answers</p>
          </Card>
          <Card className="p-6 border-border/40 bg-card">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-6 h-6 text-accent" />
              <span className="font-semibold">Pass at 700+</span>
            </div>
            <p className="text-sm text-foreground/60">Same passing score as real exam</p>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-border/40 p-8">
          <div className="flex gap-4">
            <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Before You Start</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>• Ensure you have a quiet, distraction-free environment</li>
                <li>• Don't refresh the page during the exam or you'll lose progress</li>
                <li>• You can review and change answers before submitting</li>
                <li>• The timer cannot be paused once started</li>
                <li>• Your results will show immediately after submission</li>
              </ul>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Exam Domains Covered</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 border-border/40 bg-card">
              <p className="font-semibold text-primary mb-2">Domain 1: Identities & Governance (20%)</p>
              <p className="text-sm text-foreground/60">Azure AD, RBAC, Policies, Compliance</p>
            </Card>
            <Card className="p-6 border-border/40 bg-card">
              <p className="font-semibold text-primary mb-2">Domain 2: Storage (25%)</p>
              <p className="text-sm text-foreground/60">Storage Accounts, Databases, Backup</p>
            </Card>
            <Card className="p-6 border-border/40 bg-card">
              <p className="font-semibold text-primary mb-2">Domain 3: Compute (25%)</p>
              <p className="text-sm text-foreground/60">VMs, App Service, Containers, Scaling</p>
            </Card>
            <Card className="p-6 border-border/40 bg-card">
              <p className="font-semibold text-primary mb-2">Domain 4: Networking (15%)</p>
              <p className="text-sm text-foreground/60">VNets, Security, Connectivity</p>
            </Card>
            <Card className="p-6 border-border/40 bg-card col-span-1 md:col-span-2">
              <p className="font-semibold text-primary mb-2">Domain 5: Monitoring (15%)</p>
              <p className="text-sm text-foreground/60">Azure Monitor, Logging, Alerts</p>
            </Card>
          </div>
        </div>

        <div className="space-y-6 pt-8 border-t border-border/40">
          <h2 className="text-2xl font-bold">Choose Your Exam Mode</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              className="p-8 border-border/40 bg-card hover:border-primary/40 transition-all cursor-pointer group"
              onClick={() => onModeSelect("full")}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold">Full Practice Exam</h3>
                </div>
                <p className="text-foreground/70">
                  Take the complete 65-question exam covering all 5 domains exactly as the real AZ-104 certification
                  exam.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>• 65 questions across all domains</li>
                  <li>• 120 minutes timer</li>
                  <li>• Realistic exam experience</li>
                  <li>• Full score breakdown</li>
                </ul>
                <Button onClick={() => onModeSelect("full")} className="w-full bg-primary hover:bg-primary/90 mt-4">
                  Start Full Exam
                </Button>
              </div>
            </Card>

            <Card
              className="p-8 border-border/40 bg-card hover:border-accent/40 transition-all cursor-pointer group"
              onClick={() => onModeSelect("domain")}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-accent group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold">Domain Practice</h3>
                </div>
                <p className="text-foreground/70">
                  Focus on specific domains to strengthen weak areas. Practice one or multiple domains separately.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>• Choose 1 or more domains</li>
                  <li>• 10-15 questions per domain</li>
                  <li>• Flexible time (30-45 mins)</li>
                  <li>• Targeted learning focus</li>
                </ul>
                <Button onClick={() => onModeSelect("domain")} variant="outline" className="w-full mt-4">
                  Choose Domains
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
