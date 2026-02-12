'use client'

import { Target, Rocket, Zap, RefreshCw, Shield, Cpu, Binary, Gauge, Workflow, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function Approach() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  const steps = [
    {
      number: '01',
      icon: <Target className="w-10 h-10" />,
      title: "Architecture Scoping",
      description: "We don't just 'discover'—we audit. We map your technical ecosystem and identify high-leverage opportunities for digital dominance.",
      subpoints: ["Infra Vulnerability Audit", "Stack Optimization", "ROI Modeling", "Security Baselines"],
      accent: "text-blue-600 dark:text-blue-400"
    },
    {
      number: '02',
      icon: <Cpu className="w-10 h-10" />,
      title: "Core Engineering",
      description: "Translating blueprints into hardened systems. We build with a focus on modularity and high-availability architecture.",
      subpoints: ["Microservices Sync", "Low-latency APIs", "Edge Integration", "Encapsulated Data"],
      accent: "text-indigo-600 dark:text-indigo-400"
    },
    {
      number: '03',
      icon: <Binary className="w-10 h-10" />,
      title: "Rapid Deployment",
      description: "Execution at terminal velocity. Our CI/CD pipelines ensure that stable, production-ready code is pushed every cycle.",
      subpoints: ["Automated Pipelines", "Zero-Downtime", "Stress Testing", "Atomic Versioning"],
      accent: "text-cyan-600 dark:text-cyan-400"
    },
    {
      number: '04',
      icon: <Gauge className="w-10 h-10" />,
      title: "System Evolution",
      description: "Post-launch is where the real work begins. We provide persistent optimization to ensure your tech stays ahead.",
      subpoints: ["Predictive Scaling", "Telemetry Analytics", "Patch Automation", "Global Expansion"],
      accent: "text-blue-500 dark:text-blue-300"
    }
  ]

  const principles = [
    { icon: <Workflow className="w-6 h-6" />, title: "System-First", description: "Reliability as a core primitive." },
    { icon: <RefreshCw className="w-6 h-6" />, title: "Agile Sprints", description: "Iterative velocity with 0% waste." },
    { icon: <Shield className="w-6 h-6" />, title: "Hardened Security", description: "Encrypted at every single endpoint." },
    { icon: <Zap className="w-6 h-6" />, title: "Peak Performance", description: "Optimized for sub-ms speeds." }
  ]

  return (
    <section className="py-32 relative overflow-hidden transition-colors duration-500">
      {/* Structural Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] dark:opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/5 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full mb-8">
            <Zap className="w-4 h-4 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Operational Protocol</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-heading font-bold mb-8 tracking-tighter nexus-text-main leading-[0.9]">
            From Architecture <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
              to Global Scale.
            </span>
          </h2>
          <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed">
            A battle-tested methodology designed for high-stakes digital deployments and zero-failure environments.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-32">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
              onMouseEnter={() => setActiveStep(index)}
              onMouseLeave={() => setActiveStep(null)}
            >
              <div className={`nexus-card p-10 h-full transition-all duration-500 cursor-default border-t-4 ${activeStep === index ? 'border-t-blue-500 -translate-y-4' : 'border-t-transparent'}`}>
                {/* Step Number Background */}
                <div className="text-[100px] font-black absolute top-0 right-6 opacity-[0.03] select-none nexus-text-main">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className={`w-20 h-20 mb-8 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center transition-all duration-500 ${activeStep === index ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : step.accent}`}>
                  {step.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 nexus-text-main tracking-tight">{step.title}</h3>
                <p className="nexus-text-muted text-sm mb-8 leading-relaxed font-light">{step.description}</p>
                
                {/* HUD Subpoints */}
                <div className="space-y-3">
                  {step.subpoints.map((point, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold opacity-60 group-hover:opacity-100 transition-opacity">
                      <div className="w-2 h-[1px] bg-blue-500"></div>
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        

        {/* Guiding Principles HUD */}
        <div className="pt-24 border-t border-[var(--card-border)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {principles.map((principle, index) => (
              <div key={index} className="space-y-4 border-l border-blue-500/20 pl-6 hover:border-blue-500 transition-colors">
                <div className="text-blue-600 dark:text-blue-400">{principle.icon}</div>
                <div>
                  <h4 className="nexus-text-main font-bold text-[10px] uppercase tracking-[0.2em] mb-1">{principle.title}</h4>
                  <p className="nexus-text-muted text-sm font-light leading-tight">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Conversion Module */}
        <div className="mt-32 p-12 nexus-card rounded-[3rem] relative overflow-hidden group border-blue-500/10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left max-w-2xl">
              <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6 nexus-text-main tracking-tighter">
                Ready to Initiate <span className="text-blue-600 dark:text-blue-400">System Deployment?</span>
              </h3>
              <p className="nexus-text-muted font-light text-lg">
                Synchronize with our engineering leads to audit your current stack and begin the Nexus Protocol.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-10 rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 active:scale-95">
                <Rocket className="w-5 h-5" />
                Launch Project
              </button>
              <button className="bg-white/5 nexus-text-main border border-[var(--card-border)] font-bold py-5 px-10 rounded-2xl transition-all flex items-center justify-center gap-3 hover:bg-gray-100 dark:hover:bg-white/10">
                <Target className="w-5 h-5" />
                Review Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}