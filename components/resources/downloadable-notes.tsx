"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"

const notes = [
  {
    title: "Identity & Governance Quick Reference",
    description: "Azure AD, RBAC, Policies - Key concepts and best practices",
    pages: 12,
  },
  {
    title: "Storage Solutions Cheat Sheet",
    description: "Storage accounts, databases, backup strategies",
    pages: 10,
  },
  {
    title: "Compute Services Guide",
    description: "VMs, App Service, Containers, Serverless options",
    pages: 14,
  },
  {
    title: "Networking Deep Dive",
    description: "VNets, Security, Connectivity options",
    pages: 11,
  },
  {
    title: "Monitoring & Maintenance",
    description: "Azure Monitor, Alerts, Updates, Compliance",
    pages: 9,
  },
  {
    title: "Complete AZ-104 Formula Sheet",
    description: "All commands, concepts, and decision trees",
    pages: 25,
  },
]

export default function DownloadableNotes() {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-8">Downloadable Study Notes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note, idx) => (
          <Card key={idx} className="bg-card border-border/40 p-6 flex flex-col hover:border-primary/50 transition-all">
            <div className="flex items-start gap-3 mb-4">
              <FileText className="w-8 h-8 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold">{note.title}</h3>
                <p className="text-xs text-foreground/60 mt-1">{note.pages} pages</p>
              </div>
            </div>

            <p className="text-sm text-foreground/70 mb-6 flex-1">{note.description}</p>

            <Button className="w-full bg-primary hover:bg-primary/90 flex items-center justify-center gap-2">
              <Download size={18} />
              Download PDF
            </Button>
          </Card>
        ))}
      </div>

      <Card className="bg-accent/10 border-accent/20 p-6 mt-8">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span className="text-accent">📚</span> Additional Resources
        </h3>
        <ul className="text-sm text-foreground/70 space-y-2">
          <li>• Official Microsoft Learn - AZ-104 Learning Path</li>
          <li>• Azure Documentation - Complete reference materials</li>
          <li>• Microsoft Learn Modules - Hands-on labs and tutorials</li>
          <li>• Azure Architecture Center - Real-world scenarios and patterns</li>
          <li>• Azure REST API Documentation - API reference for automation</li>
        </ul>
      </Card>
    </section>
  )
}
