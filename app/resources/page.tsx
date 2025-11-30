"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import StudyPlan from "@/components/resources/study-plan"
import CLICommands from "@/components/resources/cli-commands"
import PowerShellCommands from "@/components/resources/powershell-commands"
import DownloadableNotes from "@/components/resources/downloadable-notes"

export default function ResourcesPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">AZ-104 Study Resources</h1>
            <p className="text-foreground/70 max-w-2xl">
              Access comprehensive study materials, commands, and study plans to accelerate your preparation
            </p>
          </div>

          <div className="space-y-12">
            <StudyPlan />
            <CLICommands />
            <PowerShellCommands />
            <DownloadableNotes />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
