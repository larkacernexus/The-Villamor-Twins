'use client'

import { 
  Mail, Phone, MapPin, Send, CheckCircle, 
  Sparkles, Shield, Zap, ArrowRight, MessageSquare
} from 'lucide-react'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingCTA from '../components/FloatingCTA'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'general',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const contactDetails = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Direct Pipeline",
      content: "+63 912 345 6789",
      description: "Available 09:00 - 18:00 PST",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Digital Correspondence",
      content: "hello@larkacer-nexus.com",
      description: "Typical response < 24h",
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-500/10"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Operations Hub",
      content: "Makati, Metro Manila",
      description: "Global delivery, local presence",
      color: "text-indigo-600 dark:text-indigo-400",
      bgColor: "bg-indigo-500/10"
    }
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulation of submission logic
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
    }, 1500)
  }

  return (
    <div className="min-h-screen transition-colors duration-500">
      <Header />
      
      <main>
        {/* --- HERO SECTION (Nexus Standard) --- */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-24 px-4 md:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-20 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl animate-fade-in text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-blue-500/5 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em]">Communication Protocol</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 tracking-tighter leading-[0.9] nexus-text-main">
                Initiate <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                  Engagement.
                </span>
              </h1>
              
              <p className="text-xl nexus-text-muted max-w-2xl font-light leading-relaxed">
                Ready to transform your digital vision into precision infrastructure? 
                Connect with our engineering leads to audit your next objective.
              </p>
            </div>
          </div>
        </section>

        {/* --- INTERFACE SECTION --- */}
        <section className="py-24 px-4 md:px-8 bg-gray-50/50 dark:bg-white/[0.02] border-y border-[var(--card-border)]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              {/* Left Side: Technical Info */}
              <div className="lg:col-span-5 space-y-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6 nexus-text-main tracking-tight">System Access</h2>
                  <p className="nexus-text-muted text-lg font-light leading-relaxed">Our team operates on a high-availability model to ensure project continuity and rapid deployment cycles.</p>
                </div>

                <div className="space-y-6">
                  {contactDetails.map((detail, index) => (
                    <div key={index} className="nexus-card p-6 flex items-center gap-6 group">
                      <div className={`w-14 h-14 ${detail.bgColor} ${detail.color} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                        {detail.icon}
                      </div>
                      <div>
                        <h3 className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold mb-1">{detail.title}</h3>
                        <p className="text-lg font-bold nexus-text-main">{detail.content}</p>
                        <p className="text-xs nexus-text-muted mt-1 font-light">{detail.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Trust Metrics Overlay */}
                <div className="p-8 border-l-4 border-blue-600 bg-white dark:bg-white/5 shadow-sm rounded-r-3xl">
                   <div className="flex items-center gap-4 mb-4">
                     <Shield className="w-5 h-5 text-blue-600" />
                     <span className="text-xs font-bold nexus-text-main uppercase tracking-widest">Security Standards</span>
                   </div>
                   <p className="text-sm nexus-text-muted leading-relaxed font-light">
                     All communications and intellectual property are protected under Tier-1 security protocols and non-disclosure agreements.
                   </p>
                </div>
              </div>

              {/* Right Side: Deployment Form */}
              <div className="lg:col-span-7 relative">
                <div className="nexus-card p-8 md:p-12 rounded-[3rem] shadow-2xl relative z-10">
                  {submitSuccess ? (
                    <div className="text-center py-16 animate-fade-in">
                      <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle className="w-12 h-12 text-emerald-500" />
                      </div>
                      <h3 className="text-3xl font-bold mb-4 nexus-text-main">Signal Received</h3>
                      <p className="nexus-text-muted mb-10 font-light">We've acknowledged your inquiry. An engineer will respond within 2 operational hours.</p>
                      <button 
                        onClick={() => setSubmitSuccess(false)} 
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline uppercase text-xs tracking-widest"
                      >
                        Send New Signal
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.2em] font-bold nexus-text-muted ml-1">Identity</label>
                          <input 
                            name="name" 
                            required 
                            className="w-full bg-white dark:bg-white/5 border border-[var(--card-border)] rounded-2xl px-6 py-4 nexus-text-main focus:border-blue-500/50 transition-all outline-none" 
                            placeholder="Full Name" 
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.2em] font-bold nexus-text-muted ml-1">Channel</label>
                          <input 
                            name="email" 
                            type="email" 
                            required 
                            className="w-full bg-white dark:bg-white/5 border border-[var(--card-border)] rounded-2xl px-6 py-4 nexus-text-main focus:border-blue-500/50 transition-all outline-none" 
                            placeholder="Email Address" 
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold nexus-text-muted ml-1">Service Protocol</label>
                        <div className="relative">
                          <select 
                            name="service"
                            className="w-full bg-white dark:bg-white/5 border border-[var(--card-border)] rounded-2xl px-6 py-4 nexus-text-main focus:border-blue-500/50 transition-all outline-none appearance-none"
                          >
                            <option value="general">General Consultation</option>
                            <option value="ai">AI & Neural Networks</option>
                            <option value="web">Infrastructure Development</option>
                            <option value="consulting">Digital Strategy Audit</option>
                          </select>
                          <Zap className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500/30 pointer-events-none" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold nexus-text-muted ml-1">Operational Requirements</label>
                        <textarea 
                          name="message" 
                          required 
                          rows={5} 
                          className="w-full bg-white dark:bg-white/5 border border-[var(--card-border)] rounded-2xl px-6 py-4 nexus-text-main focus:border-blue-500/50 transition-all outline-none resize-none" 
                          placeholder="Describe your technical objectives..." 
                        />
                      </div>

                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl shadow-blue-600/20 active:scale-95"
                      >
                        {isSubmitting ? "Syncing..." : "Transmit Request"}
                        <Send className="w-5 h-5" />
                      </button>
                    </form>
                  )}
                </div>
                
                {/* Decorative background element */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600/5 rounded-full blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* --- FINAL GLOBAL SCALE SECTION --- */}
        <section className="py-24 px-4 border-b border-[var(--card-border)]">
          <div className="container mx-auto text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
               {['Cloudflare', 'Next.js', 'PostgreSQL', 'Vercel'].map((tech) => (
                 <span key={tech} className="text-xl font-black nexus-text-main tracking-widest uppercase">{tech}</span>
               ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  )
}