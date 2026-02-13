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
      thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop", 
      results: [
        { metric: "Revenue Growth", value: "40%" },
        { metric: "Mobile Conv.", value: "65%" },
        { metric: "Latency", value: "-60%" }
      ],
      link: "/work/retail-revolution",
      featured: true,
      tags: ["Headless", "Infrastructure"],
      color: "from-blue-400 to-cyan-400"
    },
    {
      id: 2,
      category: "Enterprise Portal",
      title: "Operational Excellence",
      client: "Industrial Systems Inc.",
      description: "Internal business intelligence nexus that unified fragmented manufacturing workflows into a single source of truth.",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
      results: [
        { metric: "Efficiency Gain", value: "60%" },
        { metric: "Error Reduct.", value: "75%" },
        { metric: "Cost Recovery", value: "$120K" }
      ],
      link: "/work/operational-excellence",
      featured: true,
      tags: ["Automation", "BI"],
      color: "from-blue-600 to-indigo-500"
    },
    {
      id: 3,
      category: "Financial Ecosystem",
      title: "Team Transformation",
      client: "Global Fintech Partners",
      description: "Strategic integration of a dedicated digital delivery unit into client operations for accelerated deployment cycles.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=2070&auto=format&fit=crop",
      results: [
        { metric: "Op. Savings", value: "35%" },
        { metric: "Uptime", value: "99.9%" },
        { metric: "Quality Score", value: "98%" }
      ],
      link: "/work/team-transformation",
      featured: true,
      tags: ["Managed", "Cloud"],
      color: "from-indigo-500 to-purple-500"
    }
  ]

  const filters = [
    { id: 'all', label: 'All Engagements' },
    { id: 'featured', label: 'Priority Cases' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'portal', label: 'Enterprise' }
  ]

  const filteredCases = caseStudies.filter(cs => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'featured') return cs.featured
    if (activeFilter === 'ecommerce') return cs.category === 'E-commerce Platform'
    if (activeFilter === 'portal') return cs.category === 'Enterprise Portal'
    return false
  })

  return (
    <div className="min-h-screen bg-[var(--bg-main)] transition-colors duration-500">
      <Header />
      <main>
        {/* --- HERO SECTION --- */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-8 overflow-hidden">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-600/5 dark:bg-blue-600/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-cyan-500/5 dark:bg-cyan-500/10 blur-[100px] pointer-events-none" />
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-white/50 dark:bg-blue-500/10 backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em]">Proven Excellence</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 tracking-tighter leading-[0.9] nexus-text-main">
                Selected <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  Engagements.
                </span>
              </h1>
              
              <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed border-l-2 border-blue-600/20 pl-6 italic">
                A showcase of technical architecture and strategic execution. Precision-engineered solutions for high-stakes digital environments.
              </p>
            </div>
          </div>
        </section>

        {/* --- PORTFOLIO GRID --- */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/30 dark:bg-white/[0.01] border-y border-[var(--card-border)]">
          <div className="container mx-auto">
            {/* Filter Bar */}
            <div className="flex flex-wrap gap-3 mb-16">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-8 py-3 text-[10px] font-bold uppercase tracking-widest transition-all rounded-xl border ${
                    activeFilter === f.id
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'bg-white dark:bg-white/5 border-[var(--card-border)] nexus-text-muted hover:border-blue-500/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {filteredCases.map((cs, index) => (
                <div key={cs.id} className="nexus-card group relative p-8 md:p-10 rounded-[3rem] bg-[var(--card-bg)] border border-[var(--card-border)] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/5">
                  
                  {/* FIXED HIGH-CONTRAST NUMBERS */}
                  <div className="absolute top-6 right-10 pointer-events-none select-none z-0">
                    <span className="text-8xl font-black tracking-tighter text-[#475569] dark:text-white/20 transition-all duration-700 block">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Visual Preview Area with Image */}
                  <div className={`aspect-[16/9] mb-10 overflow-hidden relative rounded-[2rem] border border-[var(--card-border)] group-hover:border-blue-500/30 transition-all duration-500`}>
                    <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img 
                      src={cs.thumbnail} 
                      alt={cs.title} 
                      className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100 grayscale-[100%] group-hover:grayscale-0" 
                    />
                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                       <div className="bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20">
                          <Zap className="w-5 h-5 text-white" />
                       </div>
                    </div>
                  </div>

                  {/* Header */}
                  <div className="relative z-10 flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-bold nexus-text-main mb-2 tracking-tight group-hover:text-blue-600 transition-colors">
                        {cs.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-[2px] bg-blue-600" />
                        <p className="text-blue-600 dark:text-blue-400 font-bold text-[10px] uppercase tracking-widest">{cs.category}</p>
                      </div>
                    </div>
                    <Link href={cs.link} className="p-4 rounded-2xl bg-gray-100 dark:bg-white/5 border border-[var(--card-border)] hover:bg-blue-600 hover:text-white transition-all">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                  </div>

                  <p className="relative z-10 nexus-text-muted mb-10 leading-relaxed font-light text-lg">
                    {cs.description}
                  </p>

                  {/* Metrics Grid */}
                  <div className="relative z-10 grid grid-cols-3 gap-4 pt-8 border-t border-[var(--card-border)]">
                    {cs.results.map((r, idx) => (
                      <div key={idx}>
                        <div className="text-2xl font-bold nexus-text-main tracking-tighter">{r.value}</div>
                        <div className="text-[9px] nexus-text-muted uppercase tracking-widest font-black mt-1">{r.metric}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- STATS SECTION --- */}
        <section className="py-24 px-4 md:px-8 border-b border-[var(--card-border)]">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: <Activity className="w-8 h-8 text-blue-600" />, val: "99.9%", label: "Deployment Uptime" },
              { icon: <Globe className="w-8 h-8 text-cyan-600" />, val: "Global", label: "Operational Scale" },
              { icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />, val: "Tier-1", label: "Security Standards" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="mb-6 p-5 bg-blue-500/5 rounded-[2rem] border border-blue-500/10 transition-transform hover:rotate-6">{item.icon}</div>
                <div className="text-5xl font-bold nexus-text-main mb-2 tracking-tighter">{item.val}</div>
                <div className="nexus-text-muted text-[10px] uppercase tracking-[0.3em] font-black">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* --- FINAL CTA --- */}
        <section className="py-40 px-4">
          <div className="container mx-auto max-w-4xl text-left border-t border-[var(--card-border)] pt-20">
            <h2 className="text-5xl md:text-8xl font-heading font-bold nexus-text-main mb-10 tracking-tighter leading-[0.9]">
              Start the <span className="text-blue-600">Protocol.</span>
            </h2>
            <p className="nexus-text-muted text-xl mb-14 font-light leading-relaxed max-w-2xl">
              We are currently evaluating technical partnerships for Q3 2026. 
              Let's audit your current architecture.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-4 bg-blue-600 text-white font-bold py-5 px-14 rounded-2xl text-lg transition-all hover:bg-blue-700 hover:-translate-y-1 shadow-xl shadow-blue-600/20"
            >
              Inquire Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}