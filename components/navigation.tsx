"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border/40 backdrop-blur supports-[backdrop-filter]:bg-background/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
              ☁️
            </div>
            Azure AZ-104
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/learn" className="text-foreground/70 hover:text-foreground transition">
              Learn
            </Link>
            <Link href="/exam" className="text-foreground/70 hover:text-foreground transition">
              Practice Exam
            </Link>
            <Link href="/resources" className="text-foreground/70 hover:text-foreground transition">
              Resources
            </Link>
            <Link href="/dashboard" className="text-foreground/70 hover:text-foreground transition">
              Dashboard
            </Link>
          </div>

          <Button asChild className="hidden md:flex bg-primary hover:bg-primary/90">
            <Link href="/exam">Start Exam</Link>
          </Button>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/learn" className="text-foreground/70 hover:text-foreground transition">
              Learn
            </Link>
            <Link href="/exam" className="text-foreground/70 hover:text-foreground transition">
              Practice Exam
            </Link>
            <Link href="/resources" className="text-foreground/70 hover:text-foreground transition">
              Resources
            </Link>
            <Link href="/dashboard" className="text-foreground/70 hover:text-foreground transition">
              Dashboard
            </Link>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href="/exam">Start Exam</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
