'use client'

import { ExternalLink, Zap, Activity, Globe, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const caseStudies = [
    {
      id: 1,
      category: "E-commerce Platform",
      title: "Retail Revolution",
      client: "Confidential Fashion Group",
      description: "A complete architectural overhaul of a legacy retail system into a high-conversion powerhouse built for 2026 market demands.",
      results: [
        { metric: "Revenue Growth", value: "40%" },
        { metric: "Mobile Conv.", value: "65%" },
        { metric: "Latency", value: "-60%" }
      ],
      link: "/work/retail-revolution",
      featured: true,
      tags: ["Headless", "Infrastructure"],
      // ADDED: Unsplash Tech/Retail Image
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: 2,
      category: "Enterprise Portal",
      title: "Operational Excellence",
      client: "Industrial Systems Inc.",
      description: "Internal business intelligence nexus that unified fragmented manufacturing workflows into a single source of truth.",
      results: [
        { metric: "Efficiency Gain", value: "60%" },
        { metric: "Error Reduct.", value: "75%" },
        { metric: "Cost Recovery", value: "$120K" }
      ],
      link: "/work/operational-excellence",
      featured: true,
      tags: ["Automation", "BI"],
      // ADDED: Unsplash Industrial/Data Image
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: 3,
      category: "Financial Ecosystem",
      title: "Team Transformation",
      client: "Global Fintech Partners",
      description: "Strategic integration of a dedicated digital delivery unit into client operations for accelerated deployment cycles.",
      results: [
        { metric: "Op. Savings", value: "35%" },
        { metric: "Uptime", value: "99.9%" },
        { metric: "Quality Score", value: "98%" }
      ],
      link: "/work/team-transformation",
      featured: true,
      tags: ["Managed", "Cloud"],
      // ADDED: Unsplash Fintech/Office Image
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
    }
  ]

  // ... (Filters and Filter logic stay the same)

  return (
    <div className="min-h-screen transition-colors duration-500">
      <Header />
      <main>
        {/* --- HERO SECTION --- */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-20 pointer-events-none" />
          <div className="container mx-auto relative z-10">
             {/* ... (Hero content stays the same) ... */}
          </div>
        </section>

        {/* --- PORTFOLIO GRID --- */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/50 dark:bg-white/[0.02] border-y border-[var(--card-border)]">
          <div className="container mx-auto">
            {/* Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {caseStudies.map((cs, index) => (
                <div key={cs.id} className="nexus-card group relative p-8 md:p-10 rounded-[2.5rem] overflow-hidden">
                  
                  {/* UPDATED: Visual Image Area */}
                  <div className="aspect-[16/9] mb-10 overflow-hidden relative rounded-[2rem] border border-[var(--card-border)]">
                    <img 
                      src={cs.image} 
                      alt={cs.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Dark overlay that fades on hover */}
                    <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500" />
                    {/* The Carbon Fibre texture on top of the image */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
                  </div>

                  {/* Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-bold nexus-text-main mb-2 tracking-tight group-hover:text-blue-600 transition-colors">
                        {cs.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-[1px] bg-blue-600"></span>
                        <p className="text-blue-600 dark:text-blue-400 font-bold text-[10px] uppercase tracking-widest">{cs.category}</p>
                      </div>
                    </div>
                    <Link href={cs.link} className="p-4 rounded-2xl bg-gray-100 dark:bg-white/5 border border-[var(--card-border)] hover:bg-blue-600 hover:text-white transition-all">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                  </div>

                  <p className="nexus-text-muted mb-10 leading-relaxed font-light">
                    {cs.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[var(--card-border)]">
                    {cs.results.map((r, idx) => (
                      <div key={idx}>
                        <div className="text-2xl font-bold nexus-text-main tracking-tighter">{r.value}</div>
                        <div className="text-[9px] nexus-text-muted uppercase tracking-widest font-bold mt-1">{r.metric}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ... (Stats and Final CTA stay the same) ... */}
      </main>
      <Footer />
    </div>
  )
}