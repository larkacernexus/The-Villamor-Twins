'use client'

import { Code, Users, BarChart, Headphones, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function Solutions() {
  const solutions = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Digital Product Development",
      description: "Engineering bespoke digital infrastructure. We build high-performance platforms designed for global scale.",
      highlights: [
        "Full-stack custom applications",
        "Enterprise-grade platforms",
        "High-availability architecture",
        "API-first ecosystem design"
      ],
      ctaText: "Access Tech Stack",
      link: "/services#development",
      accent: "group-hover:border-blue-500/50"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Digital Workforce Solutions",
      description: "Direct integration of the top 1% of Filipino engineering and technical talent into your internal workflows.",
      highlights: [
        "Dedicated engineering pods",
        "L3 Technical support units",
        "Autonomous process experts",
        "Seamless workflow sync"
      ],
      ctaText: "Deploy Talent",
      link: "/services#workforce",
      accent: "group-hover:border-cyan-500/50"
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Technology Transformation",
      description: "Modernizing legacy systems with surgical precision. We bridge the gap between technical debt and future-readiness.",
      highlights: [
        "Legacy stack migration",
        "Cloud-native optimization",
        "Data pipeline engineering",
        "Security architecture audits"
      ],
      ctaText: "Initiate Transformation",
      link: "/services#transformation",
      accent: "group-hover:border-indigo-500/50"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Continuous Engineering",
      description: "System integrity isn't a milestone; it's a constant. We provide persistent monitoring and iterative improvement.",
      highlights: [
        "24/7 System telemetry",
        "Proactive patch management",
        "Feature velocity scaling",
        "Strategic infra consulting"
      ],
      ctaText: "Establish Partnership",
      link: "/services#partnership",
      accent: "group-hover:border-emerald-500/50"
    }
  ]

  return (
    <section id="solutions" className="py-32 relative overflow-hidden transition-colors duration-500">
      {/* Background Hardware Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="max-w-3xl mb-20 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/5 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full mb-6">
            <Sparkles size={14} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Operational Catalog</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-heading font-bold mb-8 tracking-tighter nexus-text-main leading-none">
            Precision <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
              Digital Solutions.
            </span>
          </h2>
          <p className="text-xl nexus-text-muted font-light max-w-xl leading-relaxed">
            Modular engineering services designed to eliminate friction and maximize technical ROI across the entire stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className={`group relative nexus-card rounded-[2.5rem] transition-all duration-500 overflow-hidden ${solution.accent}`}
            >
              <div className="p-10 md:p-12">
                <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                  <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-blue-500/5">
                    {solution.icon}
                  </div>
                  <h3 className="text-3xl font-bold nexus-text-main tracking-tight">{solution.title}</h3>
                </div>
                
                <p className="nexus-text-muted text-lg mb-8 font-light leading-relaxed">
                  {solution.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {solution.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-blue-600/40 dark:text-blue-400/40" />
                      <span className="text-sm nexus-text-muted font-medium tracking-wide">{highlight}</span>
                    </div>
                  ))}
                </div>
                
                <Link 
                  href={solution.link}
                  className="inline-flex items-center gap-3 nexus-text-main font-bold group/link bg-gray-100 dark:bg-white/5 py-3 px-6 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 border border-[var(--card-border)]"
                >
                  <span className="text-[10px] uppercase tracking-widest">{solution.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </div>
              
              {/* Animated Accent Line */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}