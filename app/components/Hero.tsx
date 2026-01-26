'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { Rocket, Play } from 'lucide-react'

interface CounterProps {
  count: number
  suffix?: string
  prefix?: string
  delay: number
}

const Counter = ({ count, suffix = '', prefix = '', delay }: CounterProps) => {
  const [currentCount, setCurrentCount] = useState(0)
  const counterRef = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          
          let start = 0
          const increment = count / 50 // Adjust speed here
          const timer = setInterval(() => {
            start += increment
            if (start >= count) {
              setCurrentCount(count)
              clearInterval(timer)
            } else {
              setCurrentCount(Math.floor(start))
            }
          }, 30)
        }
      },
      { threshold: 0.5 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current)
      }
    }
  }, [count])

  return (
    <span ref={counterRef}>
      {prefix}{currentCount}{suffix}
    </span>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl" data-aos="fade-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-700 bg-clip-text text-transparent">
              Digital Excellence,
            </span>
            <br />
            <span className="text-gray-800">Filipino Precision</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10">
            Premium IT infrastructure and dedicated digital teams from the Philippines top 1% talent. 
            Enterprise-grade solutions for ambitious businesses.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link 
              href="/contact" 
              className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
            >
              <Rocket size={20} />
              Start Your Project
            </Link>
            <Link 
              href="#services" 
              className="btn-secondary inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
            >
              <Play size={20} />
              View Solutions
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="text-center" data-aos="fade-up" data-aos-delay="100">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                <Counter count={99} suffix="%" delay={100} />
              </div>
              <div className="text-gray-600 font-medium">Client Satisfaction</div>
            </div>
            <div className="text-center" data-aos="fade-up" data-aos-delay="200">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                <Counter count={150} suffix="+" delay={200} />
              </div>
              <div className="text-gray-600 font-medium">Projects Delivered</div>
            </div>
            <div className="text-center" data-aos="fade-up" data-aos-delay="300">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                <Counter count={24} suffix="/7" delay={300} />
              </div>
              <div className="text-gray-600 font-medium">Response Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}