"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function DomainProgress() {
  const data = [
    { domain: "Identity", completed: 85, target: 100 },
    { domain: "Storage", completed: 72, target: 100 },
    { domain: "Compute", completed: 78, target: 100 },
    { domain: "Networking", completed: 65, target: 100 },
    { domain: "Monitoring", completed: 58, target: 100 },
  ]

  return (
    <Card className="bg-card border-border/40 p-6">
      <h3 className="text-xl font-semibold mb-6">Domain-wise Progress</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="domain" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="completed" fill="var(--color-primary)" name="Completed %" />
          <Bar dataKey="target" fill="var(--color-muted)" name="Target %" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-6 space-y-3">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <span className="font-semibold">{item.domain}</span>
            <div className="flex items-center gap-4">
              <div className="w-24 bg-muted rounded-full h-2 overflow-hidden">
                <div className="bg-primary h-full" style={{ width: `${item.completed}%` }} />
              </div>
              <span className="text-sm font-semibold w-12 text-right">{item.completed}%</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
