"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, BarChart3 } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Master Azure <span className="text-primary">Administrator</span> Certification
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
              Comprehensive preparation platform for Microsoft AZ-104 exam with real-world practice tests, interactive
              learning modules, and expert guidance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/exam" className="flex items-center gap-2">
                Take Practice Exam <ArrowRight size={20} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/learn">Start Learning</Link>
            </Button>
          </div>

          <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-card rounded-lg p-6 border border-border/40">
              <BookOpen className="w-8 h-8 text-primary mb-3" />
              <p className="font-semibold">5 Core Modules</p>
              <p className="text-sm text-foreground/60">Complete Azure skillsets</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border/40">
              <BarChart3 className="w-8 h-8 text-accent mb-3" />
              <p className="font-semibold">60+ Questions</p>
              <p className="text-sm text-foreground/60">Real exam patterns</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border/40">
              <div className="w-8 h-8 text-primary mb-3 text-lg">⏱️</div>
              <p className="font-semibold">120 Min Timer</p>
              <p className="text-sm text-foreground/60">Real exam conditions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
