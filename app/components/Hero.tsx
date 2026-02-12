'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { Play, Shield, Zap, ChevronRight, Activity, Sparkles } from 'lucide-react'

interface CounterProps {
  count: number
  suffix?: string
  prefix?: string
  decimals?: number
}

const Counter = ({ count, suffix = '', prefix = '', decimals = 0 }: CounterProps) => {
  const [currentCount, setCurrentCount] = useState(0)
  const counterRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let start = 0
          const duration = 2000 
          const frameRate = 1000 / 60
          const totalFrames = Math.round(duration / frameRate)
          const increment = count / totalFrames
          
          let frame = 0
          const timer = setInterval(() => {
            frame++
            start += increment
            if (frame >= totalFrames) {
              setCurrentCount(count)
              clearInterval(timer)
            } else {
              setCurrentCount(Number(start.toFixed(decimals)))
            }
          }, frameRate)
        }
      },
      { threshold: 0.1 }
    )

    if (counterRef.current) observer.observe(counterRef.current)
    return () => observer.disconnect()
  }, [count, decimals])

  return (
    <div ref={counterRef} className="tabular-nums">
      {prefix}{currentCount.toLocaleString(undefined, { minimumFractionDigits: decimals })}{suffix}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden transition-colors duration-500 pt-20">
      {/* Nexus Background System - Carbon fiber subtle overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-20 pointer-events-none" />
      
      {/* Ambient Glows - Using soft opacities for adaptive theme compatibility */}
      <div className="absolute top-1/4 -right-24 w-[500px] h-[500px] bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-[400px] h-[400px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Structural Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] dark:opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="max-w-5xl animate-fade-in">
          {/* Protocol Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/30 rounded-full mb-8 bg-blue-500/5 backdrop-blur-sm">
            <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-[10px] font-bold nexus-text-main uppercase tracking-[0.3em]">Protocol v2.6 // Global Infrastructure</span>
          </div>

          <h1 className="text-6xl md:text-9xl font-heading font-bold mb-8 tracking-tighter leading-[0.85] nexus-text-main">
            Digital Excellence, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 dark:from-blue-400 dark:via-cyan-300 dark:to-blue-600">
              Filipino Precision.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl nexus-text-muted mb-12 max-w-2xl font-light leading-relaxed">
            Premium IT infrastructure and dedicated engineering teams sourced from the top 1% of technical talent. 
            We build the mission-critical systems that power ambitious enterprises.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 mb-24">
            <Link 
              href="/contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-12 rounded-2xl text-lg transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 active:scale-95 group"
            >
              <Zap className="w-5 h-5 fill-current" />
              Start Engagement
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/work" 
              className="bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 nexus-text-main border border-[var(--card-border)] font-bold py-5 px-12 rounded-2xl text-lg transition-all text-center backdrop-blur-md flex items-center justify-center gap-3"
            >
              <Play className="w-5 h-5 fill-current text-blue-600 dark:text-blue-400" />
              View Portfolio
            </Link>
          </div>
          
          {/* Engineering Stats - Modular "Nexus" Style */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-12 border-t border-[var(--card-border)]">
            <div className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-bold tracking-tighter nexus-text-main flex items-center gap-2">
                <Counter count={99.9} suffix="%" decimals={1} />
              </div>
              <div className="text-[10px] nexus-text-muted uppercase tracking-[0.3em] font-bold">Network SLA Guaranteed</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-bold tracking-tighter text-blue-600 dark:text-blue-400">
                <Counter count={150} suffix="+" />
              </div>
              <div className="text-[10px] nexus-text-muted uppercase tracking-[0.3em] font-bold">Systems Orchestrated</div>
            </div>

            <div className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-bold tracking-tighter text-cyan-600 dark:text-cyan-400 flex items-center gap-3">
                <Activity className="w-10 h-10 text-cyan-500 animate-pulse" />
                <Counter count={15} suffix="ms" />
              </div>
              <div className="text-[10px] nexus-text-muted uppercase tracking-[0.3em] font-bold">Median API Latency</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}