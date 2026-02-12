'use client'

import { Users, Sparkles, Cpu, Layers, ShieldCheck, Zap, ArrowUpRight } from 'lucide-react'

export default function WhyUs() {
  const advantages = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Full-Stack Autonomy",
      description: "We don't just 'assist'—we take ownership. From bare metal infrastructure to high-level API orchestration.",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "The Top 1% Tier",
      description: "Direct access to the Philippines' most elite architects. Superior technical output without the enterprise overhead.",
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-500/10"
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Modular Scaling",
      description: "Systems built on the Nexus Protocol—modular units that scale independently to meet traffic surges.",
      color: "text-indigo-600 dark:text-indigo-400",
      bgColor: "bg-indigo-500/10"
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Data Sovereignty",
      description: "Hardened security that assumes a breach mindset. Your data is encrypted and isolated at every node.",
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-500/10"
    }
  ]

  return (
    <section className="py-32 relative overflow-hidden transition-colors duration-500">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-end mb-24">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/5 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full mb-6">
              <Sparkles size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">The Nexus Advantage</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-heading font-bold mb-8 tracking-tighter nexus-text-main leading-[0.9]">
              Engineered for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                Operational Superiority.
              </span>
            </h2>
            <p className="text-xl nexus-text-muted font-light max-w-2xl leading-relaxed">
              Generic providers focus on tickets and tasks. We focus on system integrity and your long-term technical trajectory.
            </p>
          </div>
          
          {/* Technical ROI HUD */}
          <div className="lg:col-span-4 bg-blue-600 p-8 rounded-[2rem] text-white shadow-2xl shadow-blue-600/20 relative overflow-hidden group">
            <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-blue-200 mb-4">Performance Impact</div>
              <div className="text-4xl font-bold mb-2">40% Redux</div>
              <p className="text-blue-100 text-sm font-light">Average reduction in infrastructure overhead within 6 months of deployment.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className="nexus-card p-10 rounded-[2.5rem] transition-all duration-500 group relative flex flex-col justify-between"
            >
              <div>
                <div className={`w-16 h-16 ${advantage.bgColor} ${advantage.color} rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-[360deg] transition-all duration-700`}>
                  {advantage.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 nexus-text-main tracking-tight">
                  {advantage.title}
                </h3>
                <p className="nexus-text-muted text-sm font-light leading-relaxed mb-6">
                  {advantage.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--card-border)] opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold flex items-center gap-2">
                  System Protocol Active <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/5 blur-[120px] pointer-events-none" />
    </section>
  )
}