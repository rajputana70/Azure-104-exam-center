"use client"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero-section"
import Features from "@/components/features-section"
import ModuleShowcase from "@/components/module-showcase"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <Features />
        <ModuleShowcase />
      </main>
      <Footer />
    </>
  )
}
