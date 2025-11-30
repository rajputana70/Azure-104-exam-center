"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import UserProgress from "@/components/dashboard/user-progress"
import ExamHistory from "@/components/dashboard/exam-history"
import DomainProgress from "@/components/dashboard/domain-progress"

export default function DashboardPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Your Progress Dashboard</h1>
            <p className="text-foreground/70">Track your AZ-104 exam preparation journey</p>
          </div>

          <div className="space-y-8">
            <UserProgress />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <DomainProgress />
              </div>
              <ExamHistory />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
