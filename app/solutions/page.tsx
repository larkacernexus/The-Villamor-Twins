'use client'

import { Code, Users, RefreshCw, Headphones, Zap, ArrowRight, Sparkles, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ServicesPage() {
  const services = [
    {
      id: "development",
      icon: <Code className="w-10 h-10" />,
      title: "Digital Product Development",
      description: "Transforming concepts into high-performance digital infrastructure designed for scale and market dominance.",
      features: [
        "Custom Web Applications",
        "Mobile-First Solutions",
        "API Architecture",
        "Scalable Cloud Infrastructure"
      ],
      color: "from-blue-600 to-cyan-500",
      link: "/contact?service=development"
    },
    {
      id: "workforce",
      icon: <Users className="w-10 h-10" />,
      title: "Managed Tech Pods",
      description: "Deploy top-tier technical talent that integrates directly into your existing engineering workflows and culture.",
      features: [
        "Dedicated Dev Teams",
        "Technical Support Tier 1-3",
        "Process Automation Experts",
        "Project Management"
      ],
      color: "from-blue-500 to-indigo-500",
      link: "/contact?service=workforce"
    },
    {
      id: "modernization",
      icon: <RefreshCw className="w-10 h-10" />,
      title: "Legacy Modernization",
      description: "Modernizing legacy stacks and implementing digital strategies that bridge technical debt with future-readiness.",
      features: [
        "Monolith to Microservices",
        "Cloud-Native Optimization",
        "Data Pipeline Engineering",
        "Security Architecture Audits"
      ],
      color: "from-indigo-600 to-purple-600",
      link: "/contact?service=transformation"
    },
    {
      id: "partnership",
      icon: <Headphones className="w-10 h-10" />,
      title: "Strategic Partnership",
      description: "Continuous engineering support and performance tuning to maintain mission-critical system integrity.",
      features: [
        "24/7 System Telemetry",
        "Proactive Patching",
        "Feature Velocity Scaling",
        "Strategic IT Consulting"
      ],
      color: "from-cyan-500 to-emerald-500",
      link: "/contact?service=partnership"
    }
  ]

  const industries = [
    { name: "FinTech", icon: "💰" },
    { name: "HealthTech", icon: "🏥" },
    { name: "E-commerce", icon: "🛍️" },
    { name: "EdTech", icon: "🎓" },
    { name: "SaaS", icon: "🚀" },
    { name: "Industrial", icon: "🏭" }
  ]

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Header />
      <main>
      {/* --- HERO SECTION --- */}
<section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-8 overflow-hidden bg-[var(--bg-main)]">
  
  {/* Distinctive Background Element: Deep Radial Glow */}
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
    {/* Large primary spotlight */}
    <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[80%] rounded-full bg-blue-600/5 dark:bg-blue-500/10 blur-[120px]" />
    {/* Secondary cyan accent */}
    <div className="absolute top-[10%] -left-[5%] w-[40%] h-[50%] rounded-full bg-cyan-400/5 dark:bg-cyan-500/10 blur-[100px]" />
    
    {/* Subtle SVG Grid Mask (Clean, no grains) */}
    <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.2]" 
      style={{ backgroundImage: `radial-gradient(circle, var(--card-border) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
    />
  </div>

  <div className="container mx-auto relative z-10">
    <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
      
      {/* Badge with distinct border-glow */}
      <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-white/50 dark:bg-blue-500/10 backdrop-blur-md shadow-sm shadow-blue-500/10">
        <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em]">Operational Catalog</span>
      </div>
      
      <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 tracking-tighter leading-[0.9] nexus-text-main">
        Digital Solutions <br />
        <span className="relative inline-block">
          <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500">
            Engineered for Growth.
          </span>
          {/* Subtle underline glow */}
          <span className="absolute bottom-2 left-0 w-full h-3 bg-blue-400/10 -z-10 blur-sm rounded-full"></span>
        </span>
      </h1>
      
      <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed border-l-2 border-blue-600/20 pl-6 italic">
        End-to-end engineering services designed to modernize your infrastructure, 
        optimize operations, and accelerate your digital trajectory.
      </p>
    </div>
  </div>
</section>

        {/* --- SERVICES GRID --- */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/30 dark:bg-white/[0.01] border-y border-[var(--card-border)]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service) => (
                <div 
                  key={service.id}
                  id={service.id}
                  className="nexus-card group relative p-8 md:p-12 rounded-[2.5rem] bg-[var(--card-bg)] hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500"
                >
                  <div className="flex flex-col xl:flex-row xl:items-start gap-8 md:gap-10">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-4 nexus-text-main tracking-tight">{service.title}</h3>
                      <p className="nexus-text-muted mb-10 leading-relaxed font-light">{service.description}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-sm nexus-text-muted font-medium">
                            <CheckCircle className="w-4 h-4 text-blue-500" /> {feature}
                          </div>
                        ))}
                      </div>

                      <Link 
                        href={service.link}
                        className="inline-flex items-center gap-3 font-bold text-blue-600 hover:gap-5 transition-all group/btn uppercase text-[10px] tracking-[0.2em]"
                      >
                        Initiate Service 
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- INDUSTRIES --- */}
        <section className="py-32 px-4 md:px-8">
          <div className="container mx-auto">
            <div className="max-w-3xl mb-20">
              <h2 className="text-4xl md:text-6xl font-heading font-bold nexus-text-main mb-6 tracking-tighter">Industries We <span className="text-blue-600">Transform.</span></h2>
              <p className="nexus-text-muted text-lg font-light">Specialized technical expertise across high-growth sectors.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((industry, index) => (
                <div 
                  key={index}
                  className="nexus-card p-8 rounded-[2rem] text-center group hover:border-blue-500/50 transition-all duration-500"
                >
                  <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-700">{industry.icon}</div>
                  <h3 className="font-bold text-[10px] nexus-text-muted group-hover:text-blue-600 uppercase tracking-widest">{industry.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA --- */}
        <section className="py-40 px-4">
          <div className="container mx-auto max-w-4xl text-left border-t border-[var(--card-border)] pt-20">
            <h2 className="text-5xl md:text-8xl font-heading font-bold nexus-text-main mb-10 tracking-tighter leading-[0.9]">Ready to <br />Scale?</h2>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                href="/contact" 
                className="bg-blue-600 text-white font-bold py-5 px-14 rounded-2xl text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3"
              >
                <Zap className="w-5 h-5 fill-current" /> Start Project
              </Link>
              <Link 
                href="/work" 
                className="nexus-card nexus-text-main font-bold py-5 px-14 rounded-2xl text-lg hover:bg-gray-50 dark:hover:bg-white/5 text-center transition-all"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}