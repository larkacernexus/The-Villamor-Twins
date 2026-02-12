'use client'

import { Search, Users, Rocket, TrendingUp, Sparkles, Terminal, Cpu, Zap, Activity } from 'lucide-react'

export default function Process() {
  const steps = [
    {
      number: '01',
      icon: <Terminal className="w-8 h-8" />,
      title: 'Architecture Mapping',
      description: 'Systematic analysis of technical debt and scalability requirements to define the deployment blueprint.',
      color: 'text-blue-400',
      glow: 'shadow-[0_0_20px_rgba(59,130,246,0.2)]'
    },
    {
      number: '02',
      icon: <Cpu className="w-8 h-8" />,
      title: 'Resource Provisioning',
      description: 'Surgical selection of Tier-1 engineering talent and infrastructure allocation tailored to your stack.',
      color: 'text-cyan-400',
      glow: 'shadow-[0_0_20px_rgba(34,211,238,0.2)]'
    },
    {
      number: '03',
      icon: <Zap className="w-8 h-8" />,
      title: 'Agile Deployment',
      description: 'Rapid sprint cycles with transparent version control and continuous integration/delivery (CI/CD).',
      color: 'text-indigo-400',
      glow: 'shadow-[0_0_20px_rgba(129,140,248,0.2)]'
    },
    {
      number: '04',
      icon: <Activity className="w-8 h-8" />,
      title: 'System Optimization',
      description: 'Continuous telemetry monitoring and iterative performance tuning to ensure 99.9% operational integrity.',
      color: 'text-emerald-400',
      glow: 'shadow-[0_0_20px_rgba(52,211,153,0.2)]'
    }
  ]

  return (
    <section className="py-32 bg-[#0a0f1c] relative overflow-hidden border-t border-white/5">
      {/* Background Tech Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-left mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/5 border border-blue-500/20 text-blue-400 rounded-full mb-6">
            <Sparkles size={14} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Operational Roadmap</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-white leading-none">
            The Nexus <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Execution Lifecycle.
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl font-light">
            A rigorous, engineering-first methodology designed for transparency and zero-friction scaling.
          </p>
        </div>

        <div className="relative">
          {/* Unified Connecting Rail */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="group relative"
              >
                {/* Step Icon Hexagon/Container */}
                <div className={`relative w-24 h-24 mb-8 mx-auto lg:mx-0 transition-transform duration-500 group-hover:-translate-y-2`}>
                  <div className={`absolute inset-0 bg-white/[0.03] border border-white/10 rounded-3xl rotate-6 group-hover:rotate-12 transition-transform duration-500`}></div>
                  <div className={`absolute inset-0 bg-white/[0.05] border border-white/20 rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-500`}></div>
                  <div className={`relative w-full h-full bg-[#0a0f1c] border border-white/10 rounded-3xl flex items-center justify-center ${step.color} ${step.glow}`}>
                    {step.icon}
                  </div>
                  
                  {/* Floating Number */}
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xs font-bold shadow-lg">
                    {step.number}
                  </div>
                </div>
                
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl font-bold mb-4 text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 font-light leading-relaxed text-sm md:text-base">
                    {step.description}
                  </p>
                </div>

                {/* Mobile/Tablet Divider */}
                <div className="lg:hidden w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent mx-auto mt-8"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engineering Blueprint Graphic (Subtle) */}
      <div className="absolute bottom-0 right-0 opacity-[0.02] pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="400" cy="400" r="399.5" stroke="white" />
          <circle cx="400" cy="400" r="299.5" stroke="white" />
          <circle cx="400" cy="400" r="199.5" stroke="white" />
          <path d="M0 400H400" stroke="white" />
          <path d="M400 0V400" stroke="white" />
        </svg>
      </div>
    </section>
  )
}