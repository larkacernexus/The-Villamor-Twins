'use client'

import { Target, Cpu, Code2, Shield, Zap, Sparkles, CheckCircle, Clock, ShieldAlert, RefreshCw, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ApproachPage() {
  const steps = [
    {
      number: '01',
      icon: <Target className="w-10 h-10" />,
      title: "Strategic Discovery",
      description: "We bypass the superficial. We dive into your system bottlenecks and business logic to architect a roadmap that is a competitive advantage.",
      duration: "10 Business Days",
      deliverables: ["Nexus Strategy Map", "Architecture Blueprint"],
      color: "from-blue-500 to-cyan-400"
    },
    {
      number: '02',
      icon: <Cpu className="w-10 h-10" />,
      title: "Architecture Design",
      description: "We build high-fidelity technical schemas and low-latency prototypes to ensure the foundation can handle 100x growth.",
      duration: "2-3 Weeks",
      deliverables: ["Interactive Prototypes", "API Documentation"],
      color: "from-blue-600 to-indigo-500"
    },
    {
      number: '03',
      icon: <Code2 className="w-10 h-10" />,
      title: "System Engineering",
      description: "Our development follows the 'Nexus Protocol'—modular, secure, and deployed in high-velocity sprints with automated testing.",
      duration: "Phased Sprints",
      deliverables: ["Production Code", "Quality Audits"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      number: '04',
      icon: <Shield className="w-10 h-10" />,
      title: "Nexus Deployment",
      description: "Launch is a precision operation. We handle the migration and post-launch telemetry to ensure Day 1 performance.",
      duration: "Ongoing",
      deliverables: ["Live System", "Growth Dashboard"],
      color: "from-cyan-500 to-emerald-500"
    }
  ]

  const principles = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Extreme Velocity",
      description: "Workflow optimized for speed without compromising system integrity.",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: <ShieldAlert className="w-8 h-8" />,
      title: "Security First",
      description: "Every line of code is written with an 'Assume Breach' mindset.",
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-500/10"
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Adaptive Logic",
      description: "Modular software that pivots as fast as the market moves.",
      color: "text-indigo-600 dark:text-indigo-400",
      bgColor: "bg-indigo-500/10"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Impact Metrics",
      description: "Zero vanity. We focus on conversion, latency, and operational ROI.",
      color: "text-blue-500 dark:text-blue-300",
      bgColor: "bg-blue-400/10"
    }
  ]

  return (
    <div className="min-h-screen transition-colors duration-500">
      <Header />
      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-8 overflow-hidden">
          {/* Theme-aware background pattern */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-20 pointer-events-none"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-blue-500/5 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em]">The Nexus Protocol</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 tracking-tighter leading-[0.9] nexus-text-main transition-colors">
                Precision Systems <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                  Engineering Workflow
                </span>
              </h1>
              
              <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed transition-colors">
                We replace guesswork with engineering. Our structured methodology is designed for organizations that require precision at scale.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS GRID */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/50 dark:bg-white/[0.02] border-y border-[var(--card-border)] transition-colors">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div 
                  key={index}
                  className="nexus-card group relative p-10 rounded-[2.5rem] overflow-hidden"
                >
                  {/* Step Number Background */}
                  <div className="text-6xl font-black text-gray-200 dark:text-white/[0.03] group-hover:text-blue-500/10 transition-colors absolute top-6 right-8 pointer-events-none">
                    {step.number}
                  </div>
                  
                  <div className={`mb-8 bg-gradient-to-br ${step.color} bg-clip-text text-transparent inline-block`}>
                    {step.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 nexus-text-main tracking-tight transition-colors">{step.title}</h3>
                  <p className="nexus-text-muted mb-10 text-sm leading-relaxed font-light transition-colors">{step.description}</p>
                  
                  <div className="pt-8 border-t border-[var(--card-border)] space-y-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">
                      <Clock className="w-4 h-4" /> {step.duration}
                    </div>
                    {step.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-xs nexus-text-muted font-medium">
                        <CheckCircle className="w-4 h-4 text-cyan-500/50" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OPERATIVE PRINCIPLES */}
        <section className="py-32 px-4 md:px-8">
          <div className="container mx-auto">
            <div className="max-w-3xl mb-20">
              <h2 className="text-4xl font-heading font-bold nexus-text-main mb-6 tracking-tight transition-colors">Operative Principles</h2>
              <p className="nexus-text-muted text-lg font-light leading-relaxed transition-colors">The technical standards maintained across every Nexus engagement to ensure system longevity.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((p, i) => (
                <div key={i} className="nexus-card p-10 rounded-3xl group">
                  <div className={`w-14 h-14 ${p.bgColor} ${p.color} rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110`}>
                    {p.icon}
                  </div>
                  <h3 className="font-bold text-xl mb-4 nexus-text-main tracking-tight transition-colors">{p.title}</h3>
                  <p className="nexus-text-muted text-sm leading-relaxed font-light transition-colors">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-40 px-4 relative overflow-hidden text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--card-border)] to-transparent"></div>
          
          <div className="container mx-auto max-w-4xl relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-heading font-bold nexus-text-main mb-10 tracking-tighter leading-[0.9] transition-colors">
              Deploy Your <span className="text-blue-600">Vision.</span>
            </h2>
            <p className="nexus-text-muted text-xl mb-14 font-light leading-relaxed max-w-2xl mx-auto transition-colors">
              Our engineering pipeline is currently open for Q3 2026. 
              Let’s discuss the technical requirements of your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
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