'use client'

import { ShieldCheck, Sparkles, Layers, Microscope, Fingerprint, ArrowRight, Globe, Cpu, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
  const pillars = [
    {
      icon: <Fingerprint className="w-10 h-10" />,
      title: "Bespoke Architecture",
      description: "Larkacer Nexus rejects 'off-the-shelf' solutions. Every project is engineered from the ground up to meet specific enterprise objectives.",
      accent: "text-blue-600 dark:text-blue-400",
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Precision Execution",
      description: "Our operational framework is built on ISO standards, ensuring that security and scalability are integrated into every deliverable.",
      accent: "text-cyan-600 dark:text-cyan-400",
      color: "from-blue-600 to-indigo-500"
    },
    {
      icon: <Microscope className="w-10 h-10" />,
      title: "Strategic Insight",
      description: "We serve as a technical advisory, helping partners navigate the rapidly evolving digital landscape of 2026 and beyond.",
      accent: "text-indigo-600 dark:text-indigo-400",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Layers className="w-10 h-10" />,
      title: "Elite Network",
      description: "Through our curated nexus of specialized talent, we scale resources dynamically to meet the demands of any engagement.",
      accent: "text-blue-500 dark:text-blue-300",
      color: "from-cyan-500 to-emerald-500"
    }
  ]

  return (
    <div className="min-h-screen transition-colors duration-500">
      <Header />
      <main>
        
        {/* HERO SECTION - Matching Approach Page Left-Align */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-8 overflow-hidden">
          {/* Theme-aware background patterns */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-20 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl animate-fade-in text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-blue-500/5 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em]">The Nexus Standard</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 tracking-tighter leading-[0.9] nexus-text-main">
                Engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                  Digital Dominance
                </span>
              </h1>
              
              <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed">
                Larkacer Nexus is a specialized digital engineering firm providing the infrastructure and strategic foresight required for global market leadership.
              </p>
            </div>
          </div>
        </section>

        {/* PILLARS GRID - Matching Approach Page Process Grid Style */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/50 dark:bg-white/[0.02] border-y border-[var(--card-border)]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pillars.map((pillar, index) => (
                <div 
                  key={index}
                  className="nexus-card group relative p-10 rounded-[2rem] transition-all duration-500"
                >
                  <div className="text-6xl font-black text-gray-200 dark:text-white/[0.03] group-hover:text-blue-500/10 transition-colors absolute top-6 right-8 pointer-events-none">
                    0{index + 1}
                  </div>
                  
                  <div className={`mb-8 bg-gradient-to-br ${pillar.color} bg-clip-text text-transparent inline-block`}>
                    {pillar.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 nexus-text-main tracking-tight">{pillar.title}</h3>
                  <p className="nexus-text-muted mb-10 text-sm leading-relaxed font-light">{pillar.description}</p>
                  
                  <div className="pt-8 border-t border-[var(--card-border)]">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">
                       Core Operational Unit
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION - Refined with Nexus Accents */}
        <section className="py-32 px-4 md:px-8 border-b border-[var(--card-border)]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-6xl font-heading font-bold nexus-text-main mb-8 tracking-tighter">The Nexus <br /> Philosophy</h2>
                <p className="nexus-text-muted text-xl font-light leading-relaxed mb-8">
                  We operate as a high-density intelligence unit. By stripping away administrative bloat, we allow for direct engineering-to-objective communication.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Concentrated Expertise', 'Zero Latency Delivery', 'ISO Security Standards', 'Elastic Resource Scaling'].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm font-medium nexus-text-main">
                      <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square max-w-md mx-auto lg:ml-auto flex items-center justify-center">
                 <div className="absolute inset-0 border border-blue-600/10 dark:border-white/10 rounded-full animate-spin-slower" />
                 <div className="absolute inset-12 border border-blue-600/5 dark:border-white/5 rounded-full animate-spin-slow" />
                 <Cpu className="w-24 h-24 text-blue-600 dark:text-blue-400 opacity-50" />
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA - Matching Approach Page Style */}
        <section className="py-40 px-4 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--card-border)] to-transparent"></div>
          <div className="container mx-auto max-w-4xl relative z-10 text-left">
            <h2 className="text-5xl md:text-7xl font-heading font-bold nexus-text-main mb-10 tracking-tighter leading-[0.9]">
              Secure Your <span className="text-blue-600">Dominance.</span>
            </h2>
            <p className="nexus-text-muted text-xl mb-14 font-light leading-relaxed max-w-2xl">
              Our engineering pipeline is currently open for Q3 2026. 
              Let’s discuss the technical requirements of your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                href="/contact" 
                className="bg-blue-600 text-white font-bold py-5 px-14 rounded-2xl text-lg transition-all shadow-xl shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-1 active:scale-95 text-center"
              >
                Initiate Project
              </Link>
              <Link 
                href="/work" 
                className="bg-gray-100 dark:bg-white/5 nexus-text-main border border-[var(--card-border)] font-bold py-5 px-14 rounded-2xl text-lg transition-all hover:bg-gray-200 dark:hover:bg-white/10 text-center"
              >
                Review Work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}