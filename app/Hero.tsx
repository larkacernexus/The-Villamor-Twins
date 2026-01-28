'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Rocket, Sparkles, Target } from 'lucide-react'

export default function Hero() {
  const [counts, setCounts] = useState({ projects: 0, clients: 0, satisfaction: 0 })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHasAnimated(true), 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!hasAnimated) return

    const intervals = [
      { target: 150, key: 'projects' as const, interval: 20 },
      { target: 50, key: 'clients' as const, interval: 30 },
      { target: 98, key: 'satisfaction' as const, interval: 25 }
    ]

    intervals.forEach(({ target, key, interval }) => {
      let current = 0
      const increment = target / 50
      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          setCounts(prev => ({ ...prev, [key]: target }))
          clearInterval(timer)
        } else {
          setCounts(prev => ({ ...prev, [key]: Math.floor(current) }))
        }
      }, interval)
    })
  }, [hasAnimated])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl fade-in">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">Your Partner in Digital Innovation & Growth</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-heading">
            <span className="heading-gradient block">Transform Your Vision</span>
            <span className="text-gray-800">Into Digital Success</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl text-gray-600 mb-10 max-w-3xl">
            We craft tailored digital solutions that drive growth, efficiency, and innovation for businesses of all sizes. 
            From concept to reality, we're your dedicated digital partner.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link 
              href="/contact" 
              className="btn-primary inline-flex items-center justify-center gap-3 text-lg px-8 py-4"
            >
              <Rocket size={20} />
              Start Your Journey
            </Link>
            <Link 
              href="/services" 
              className="btn-secondary inline-flex items-center justify-center gap-3 text-lg px-8 py-4"
            >
              <Target size={20} />
              Explore Solutions
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center fade-in" style={{ animationDelay: '100ms' }}>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {counts.projects}+
              </div>
              <div className="text-gray-600 font-medium">Digital Projects</div>
            </div>
            <div className="text-center fade-in" style={{ animationDelay: '200ms' }}>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {counts.clients}+
              </div>
              <div className="text-gray-600 font-medium">Satisfied Clients</div>
            </div>
            <div className="text-center fade-in" style={{ animationDelay: '300ms' }}>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {counts.satisfaction}%
              </div>
              <div className="text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}