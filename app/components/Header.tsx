'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Rocket } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { useTheme } from 'next-themes' // Added this import

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false) // Required to prevent hydration mismatch
  const { resolvedTheme } = useTheme()

  // Ensure component is mounted to access theme safely
  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Determine which logo to show
  // resolvedTheme handles 'system' preference as well as explicit light/dark
  const logoSrc = mounted && resolvedTheme === 'dark' 
    ? "/images/company_logo/landark.png" 
    : "/images/company_logo/lanlight.png" 

  return (
    <header>
      <nav 
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled 
            ? 'py-3 border-b border-[var(--card-border)] backdrop-blur-md' 
            : 'bg-transparent py-6'
        }`}
        style={{ 
          backgroundColor: scrolled ? 'var(--header-bg)' : 'transparent',
        }}
      >
        {/* Layered background for high-end glass effect */}
        <div className={`absolute inset-0 -z-10 transition-opacity duration-500 ${scrolled ? 'opacity-90 bg-[var(--bg-main)]' : 'opacity-0'}`} />

        <div className="container mx-auto px-6 md:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo Engine */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 overflow-hidden rounded-xl shadow-sm transition-transform group-hover:scale-105 active:scale-95">
                {/* Use a simple img or Next.js Image component */}
                <img 
                  src={logoSrc} 
                  alt="Larkacer Nexus Logo" 
                  className="object-contain w-full h-full transition-opacity duration-300"
                  style={{ opacity: mounted ? 1 : 0 }} // Fade in once theme is detected
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-bold nexus-text-main tracking-tighter">
                  Larkacer<span className="text-blue-600">-Nexus</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] nexus-text-muted font-bold">
                  Digital Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-8 mr-4">
                {['Solutions', 'Approach', 'Work', 'About'].map((item) => (
                  <Link 
                    key={item}
                    href={`/${item.toLowerCase()}`} 
                    className="text-[11px] font-bold uppercase tracking-[0.2em] nexus-text-main hover:text-blue-600 transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>

              <div className="h-6 w-px bg-[var(--card-border)]" />
              
              <ThemeToggle />
              
              <Link 
                href="/contact" 
                className="group flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-full text-xs font-bold transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/20 active:scale-95"
              >
                <Rocket size={14} className="group-hover:rotate-12 transition-transform" />
                Initialize Project
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-4 md:hidden">
              <ThemeToggle />
              <button 
                className="p-2 nexus-text-main hover:bg-[var(--card-bg)] rounded-xl transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 w-full p-4 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="nexus-card rounded-3xl p-6 shadow-2xl space-y-2 bg-[var(--bg-main)] border border-[var(--card-border)]">
                {['Home', 'Solutions', 'Approach', 'Work', 'About'].map((item) => (
                  <Link 
                    key={item}
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between nexus-text-main font-bold py-4 px-2 border-b border-[var(--card-border)] last:border-0"
                  >
                    {item}
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  </Link>
                ))}
                <Link 
                  href="/contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-blue-600 text-white w-full text-center py-4 rounded-2xl font-bold mt-6 flex items-center justify-center gap-2"
                >
                  <Rocket size={18} />
                  Start Journey
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}