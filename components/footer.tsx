"use client"

import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border/40 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded text-primary-foreground flex items-center justify-center text-xs">
                ☁️
              </div>
              Azure AZ-104
            </h3>
            <p className="text-sm text-foreground/70">
              Complete preparation platform for Microsoft Azure Administrator certification.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Learning</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/learn" className="text-foreground/70 hover:text-foreground">
                  Learning Modules
                </Link>
              </li>
              <li>
                <Link href="/exam" className="text-foreground/70 hover:text-foreground">
                  Practice Exam
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-foreground/70 hover:text-foreground">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dashboard" className="text-foreground/70 hover:text-foreground">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/" className="text-foreground/70 hover:text-foreground">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-foreground/70 hover:text-foreground">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-foreground/70 hover:text-foreground">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-foreground/70 hover:text-foreground">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 text-center text-sm text-foreground/60">
          <p>&copy; 2025 Azure AZ-104 Exam Center. All rights reserved.</p>
          <p className="mt-2">Preparing you for Microsoft Azure Administrator Certification</p>
        </div>
      </div>
    </footer>
  )
}
