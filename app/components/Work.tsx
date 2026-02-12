'use client'

import { ShoppingCart, Building2, TrendingUp, Users, Zap, Globe, ArrowRight, BarChart3, Award, Terminal, Activity } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Work() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const caseStudies = [
    {
      id: 1,
      icon: <ShoppingCart className="w-8 h-8" />,
      category: "E-commerce Infrastructure",
      title: "Scale-Out Retail Architecture",
      description: "Re-engineered a fragmented legacy retail stack into a high-availability headless commerce platform.",
      metrics: [
        { label: "Throughput", value: "+40%", icon: <TrendingUp className="w-4 h-4" /> },
        { label: "Conversion", value: "+28%", icon: <BarChart3 className="w-4 h-4" /> }
      ],
      link: "/work#retail"
    },
    {
      id: 2,
      icon: <Building2 className="w-8 h-8" />,
      category: "Enterprise ERP",
      title: "Neural Business Operations",
      description: "Consolidated 14 disparate manual workflows into a unified Nexus-driven internal intelligence portal.",
      metrics: [
        { label: "Efficiency", value: "60%", icon: <Zap className="w-4 h-4" /> },
        { label: "Redundancy", value: "-75%", icon: <Award className="w-4 h-4" /> }
      ],
      link: "/work#portal"
    },
    {
      id: 3,
      icon: <Users className="w-8 h-8" />,
      category: "Specialized Pods",
      title: "Managed Engineering Unit",
      description: "Deployed a dedicated Tier-1 engineering pod to manage global 24/7 technical infrastructure.",
      metrics: [
        { label: "OpEx Savings", value: "35%", icon: <TrendingUp className="w-4 h-4" /> },
        { label: "Uptime", value: "99.99%", icon: <Globe className="w-4 h-4" /> }
      ],
      link: "/work#team"
    }
  ]

  return (
    <section className="py-32 relative overflow-hidden transition-colors duration-500">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/5 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full mb-6">
              <Terminal size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Field Deployment Reports</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter nexus-text-main leading-none">
              Proven <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                Operational Impact.
              </span>
            </h2>
          </div>

          {/* High-Level Impact Summary */}
          <div className="hidden md:flex gap-12 border-l border-[var(--card-border)] pl-12">
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold nexus-text-main tracking-tighter">3.2x</div>
              <div className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold mt-2">Avg. Performance ROI</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold text-blue-600 dark:text-blue-500 tracking-tighter">98%</div>
              <div className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold mt-2">Retention Rate</div>
            </div>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div 
              key={study.id}
              className="group nexus-card rounded-[2.5rem] overflow-hidden transition-all duration-500 border-b-4 hover:border-b-blue-500"
              onMouseEnter={() => setHoveredCard(study.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    {study.icon}
                  </div>
                  <div className="text-[10px] font-bold nexus-text-muted uppercase tracking-widest bg-gray-100 dark:bg-white/5 px-3 py-1 rounded-full">
                    {study.category}
                  </div>
                </div>

                <h3 className="text-2xl font-bold nexus-text-main mb-4 tracking-tight">{study.title}</h3>
                <p className="nexus-text-muted text-sm font-light leading-relaxed mb-8 min-h-[3rem]">
                  {study.description}
                </p>

                {/* Metrics HUD - Dark/Light Adaptive */}
                <div className="grid grid-cols-2 gap-4 mb-10 p-4 bg-gray-50 dark:bg-black/40 rounded-2xl border border-[var(--card-border)]">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx}>
                      <div className="text-xl font-bold nexus-text-main flex items-center gap-2">
                        <span className="text-blue-600 dark:text-blue-500">{metric.icon}</span>
                        {metric.value}
                      </div>
                      <div className="text-[9px] uppercase tracking-widest nexus-text-muted font-bold mt-1">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <Link 
                  href={study.link}
                  className="w-full py-4 nexus-card-button flex items-center justify-center gap-3 transition-all duration-300 group/btn bg-white/5 dark:bg-white/5 border border-[var(--card-border)] rounded-xl font-bold nexus-text-main hover:bg-blue-600 hover:text-white"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em]">Analyze Report</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        

        {/* Global Impact CTA */}
        <div className="mt-24 p-12 nexus-card rounded-[3rem] text-center relative overflow-hidden group border-blue-600/20">
          <Activity className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] text-blue-600/5 dark:text-white/5 pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-heading font-bold nexus-text-main mb-6 tracking-tighter">
              Secure Your Competitive <span className="text-blue-600 dark:text-blue-400">Advantage.</span>
            </h3>
            <p className="nexus-text-muted mb-10 max-w-xl mx-auto font-light text-lg">
              Don't just maintain your systems. Transform them into high-performance assets with the Nexus Protocol.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-12 rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95">
                Initiate Project Intake
              </button>
              <button className="bg-gray-100 dark:bg-white/5 nexus-text-main border border-[var(--card-border)] font-bold py-5 px-12 rounded-2xl backdrop-blur-md hover:bg-gray-200 dark:hover:bg-white/10 transition-all">
                Download Capabilities Deck
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}