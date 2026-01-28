'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Rocket } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'glass shadow-lg py-3' : 'bg-white/95 py-5'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">LN</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-heading text-gray-900">
                Larkacer<span className="text-blue-600">-Nexus</span>
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">
                Digital Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Solutions
            </Link>
            <Link href="/approach" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Approach
            </Link>
            <Link href="/work" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Work
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              About
            </Link>
            <Link 
              href="/contact" 
              className="btn-primary flex items-center gap-2"
            >
              <Rocket size={18} />
              Start Journey
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fadeIn">
            <div className="flex flex-col space-y-4 bg-white rounded-xl p-6 shadow-xl">
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                Home
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                Solutions
              </Link>
              <Link href="/approach" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                Approach
              </Link>
              <Link href="/work" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                Work
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                About
              </Link>
              <Link href="/contact" className="btn-primary w-full text-center py-3">
                Start Journey
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}