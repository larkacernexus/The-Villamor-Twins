'use client'

import { Code, Users, BarChart, Headphones, Zap, ArrowRight, Sparkles, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ServicesPage() {
  const services = [
    {
      icon: <Code className="w-10 h-10" />,
      title: "Digital Product Development",
      description: "Transforming concepts into high-performance digital infrastructure designed for scale and market dominance.",
      features: [
        "Custom Web Applications",
        "Mobile-First Solutions",
        "API Architecture",
        "Scalable Cloud Infrastructure"
      ],
      color: "from-blue-400 to-cyan-400",
      link: "/contact?service=development"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Digital Workforce Solutions",
      description: "Deploy top-tier technical talent that integrates directly into your existing engineering workflows.",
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
      icon: <BarChart className="w-10 h-10" />,
      title: "Technology Transformation",
      description: "Modernizing legacy stacks and implementing digital strategies that future-proof global operations.",
      features: [
        "Legacy System Migration",
        "Cloud Optimization",
        "Data Pipeline Engineering",
        "Security Audits"
      ],
      color: "from-indigo-500 to-purple-500",
      link: "/contact?service=transformation"
    },
    {
      icon: <Headphones className="w-10 h-10" />,
      title: "Strategic Partnership",
      description: "Continuous engineering support and performance tuning to maintain mission-critical system integrity.",
      features: [
        "24/7 System Monitoring",
        "Security Patching",
        "Feature Iteration",
        "Strategic Consulting"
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
    <div className="min-h-screen transition-colors duration-500">
      <Header />
      <main>
        {/* --- HERO SECTION (Nexus Standard) --- */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-20 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl animate-fade-in text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-blue-500/5 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em]">Our Capabilities</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 tracking-tighter leading-[0.9] nexus-text-main">
                Digital Solutions <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                  Engineered for Growth.
                </span>
              </h1>
              
              <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed">
                End-to-end engineering services designed to modernize your infrastructure, 
                optimize operations, and accelerate your digital trajectory.
              </p>
            </div>
          </div>
        </section>

        {/* --- SERVICES GRID --- */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/50 dark:bg-white/[0.02] border-y border-[var(--card-border)]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className="nexus-card group relative p-8 md:p-12 rounded-[3rem] overflow-hidden"
                >
                  <div className="flex flex-col xl:flex-row xl:items-start gap-8 md:gap-10">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-500`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-4 nexus-text-main tracking-tight transition-colors">{service.title}</h3>
                      <p className="nexus-text-muted mb-10 leading-relaxed font-light transition-colors">{service.description}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-sm nexus-text-muted font-medium">
                            <CheckCircle className="w-4 h-4 text-blue-500/50" /> {feature}
                          </div>
                        ))}
                      </div>

                      <Link 
                        href={service.link}
                        className="inline-flex items-center gap-3 font-bold text-blue-600 dark:text-blue-400 hover:gap-5 transition-all group/btn uppercase text-[10px] tracking-[0.2em]"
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

        {/* --- INDUSTRIES SECTION --- */}
        <section className="py-32 px-4 md:px-8">
          <div className="container mx-auto">
            <div className="max-w-3xl mb-20 text-left">
              <h2 className="text-4xl md:text-6xl font-heading font-bold nexus-text-main mb-6 tracking-tighter transition-colors">Industries We <span className="text-blue-600">Transform.</span></h2>
              <p className="nexus-text-muted text-lg font-light leading-relaxed transition-colors">Specialized technical expertise across high-growth sectors where precision is a requirement, not an option.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((industry, index) => (
                <div 
                  key={index}
                  className="nexus-card p-8 rounded-[2rem] text-center group hover:-translate-y-2 transition-all duration-500"
                >
                  <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-700">{industry.icon}</div>
                  <h3 className="font-bold text-[10px] nexus-text-muted group-hover:text-blue-600 dark:group-hover:text-blue-400 uppercase tracking-widest transition-colors">{industry.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FINAL CTA (Nexus Standard) --- */}
        <section className="py-40 px-4 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--card-border)] to-transparent"></div>
          <div className="container mx-auto max-w-4xl relative z-10 text-left">
            <h2 className="text-5xl md:text-8xl font-heading font-bold nexus-text-main mb-10 tracking-tighter leading-[0.9] transition-colors">Ready to <br />Scale?</h2>
            <p className="nexus-text-muted text-xl mb-14 font-light leading-relaxed max-w-2xl transition-colors">
              Let's discuss how our digital solutions can drive operational ROI and engineering excellence for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                href="/contact" 
                className="bg-blue-600 text-white font-bold py-5 px-14 rounded-2xl text-lg transition-all shadow-xl shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-1 active:scale-95 text-center flex items-center justify-center gap-3"
              >
                <Zap className="w-5 h-5 fill-current" /> Start Project
              </Link>
              <Link 
                href="/work" 
                className="bg-gray-100 dark:bg-white/5 nexus-text-main border border-[var(--card-border)] font-bold py-5 px-14 rounded-2xl text-lg transition-all hover:bg-gray-200 dark:hover:bg-white/10 text-center active:scale-95"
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