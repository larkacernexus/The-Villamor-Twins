'use client'

import { Calendar, Phone, Cpu, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-500">
      {/* Background Tech Pulse */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div 
          className="max-w-5xl mx-auto nexus-card rounded-[3rem] p-8 md:p-20 relative overflow-hidden border-blue-500/10"
        >
          {/* Decorative Corner Accents - Responsive to Theme */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-blue-600/30 dark:border-blue-400/30 rounded-tl-[3rem]" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-blue-600/30 dark:border-blue-400/30 rounded-br-[3rem]" />

          <div className="text-center mb-16 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/5 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full mb-8">
              <Cpu size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">System Linkage Available</span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-heading font-bold mb-8 tracking-tighter nexus-text-main leading-tight">
              Ready to Initialize <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                Larkacer Nexus?
              </span>
            </h2>
            
            <p className="text-xl nexus-text-muted mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Synchronize with our lead engineers to map your technical roadmap and secure your operational advantage.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-10 rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 active:scale-95 text-lg"
              >
                <Calendar className="w-5 h-5" />
                Schedule Tech Consult
              </Link>
              
              <a 
                href="tel:+639171234567"
                className="bg-gray-100 dark:bg-white/5 nexus-text-main border border-[var(--card-border)] font-bold py-5 px-10 rounded-2xl transition-all flex items-center justify-center gap-3 text-lg hover:bg-gray-200 dark:hover:bg-white/10"
              >
                <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Direct Link-up
              </a>
            </div>
          </div>

          {/* Verification Metrics HUD */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-12 border-t border-[var(--card-border)]">
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-heading font-bold nexus-text-main mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                30m
              </div>
              <div className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold">Initial Scoping</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-heading font-bold nexus-text-main mb-2 flex items-center justify-center gap-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                <ShieldCheck className="w-6 h-6 text-blue-600/50" />
                NDA
              </div>
              <div className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold">Security Guaranteed</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-heading font-bold nexus-text-main mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                $0
              </div>
              <div className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold">Architecture Audit</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}