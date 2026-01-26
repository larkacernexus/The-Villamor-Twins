'use client'

import { Calendar, Briefcase, Phone, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function CTA() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = [
    { value: '30', label: 'Minute Consultation' },
    { value: '100%', label: 'Confidential' },
    { value: '0', label: 'Obligation' }
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div 
          className="max-w-4xl mx-auto text-center bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-16 border border-white/20"
          data-aos="fade-up"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Ready to Elevate Your Digital Operations?
          </h2>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Book a strategy session with our solutions architect to explore how our premium services can transform your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/contact"
              className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 text-lg"
            >
              <Calendar className="w-5 h-5" />
              Schedule Strategy Call
            </Link>
            
            <Link 
              href="/portfolio"
              className="btn-secondary inline-flex items-center justify-center gap-3 px-8 py-4 text-lg"
            >
              <Briefcase className="w-5 h-5" />
              View Case Studies
            </Link>
            
            <a 
              href="tel:+639171234567"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 inline-flex items-center justify-center gap-3 text-lg"
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {mounted ? (
                    <span className="counter" data-count={stat.value.replace('%', '').replace('+', '')}>
                      0
                    </span>
                  ) : '0'}
                  {stat.value.includes('%') && '%'}
                  {stat.value.includes('+') && '+'}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}