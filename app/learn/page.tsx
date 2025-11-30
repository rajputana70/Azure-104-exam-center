"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ModuleNav from "@/components/learn/module-nav"
import ModuleContent from "@/components/learn/module-content"

export default function LearnPage() {
  const searchParams = useSearchParams()
  const moduleId = searchParams.get("module") || "1"
  const [selectedModule, setSelectedModule] = useState(moduleId)

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Azure AZ-104 Learning Modules</h1>
            <p className="text-foreground/70">
              Master each domain with comprehensive lessons, real-world examples, and hands-on guidance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <ModuleNav selectedModule={selectedModule} onSelectModule={setSelectedModule} />
            </div>
            <div className="lg:col-span-3">
              <ModuleContent moduleId={selectedModule} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
