'use client'

import { MessageSquare, X, Calendar, Mail, Phone, ArrowRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 400px
      setIsVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  const actions = [
    { 
      label: 'Schedule Call', 
      href: '/contact', 
      icon: Calendar, 
      color: 'bg-blue-600',
      isLink: true 
    },
    { 
      label: 'Email Support', 
      href: 'mailto:hello@larkacer-nexus.com', 
      icon: Mail, 
      color: 'bg-cyan-600',
      isLink: false 
    },
    { 
      label: 'Direct Line', 
      href: 'tel:+639171234567', 
      icon: Phone, 
      color: 'bg-slate-800 dark:bg-slate-700',
      isLink: false 
    },
  ]

  return (
    <>
      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)] z-50 transition-all duration-500 active:scale-90 group ${
          isOpen 
            ? 'bg-slate-900 text-white rotate-90' 
            : 'bg-blue-600 text-white hover:bg-blue-500'
        }`}
        aria-label="Contact Menu"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
             <MessageSquare className="w-6 h-6" />
             <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 border-2 border-blue-600 rounded-full animate-pulse" />
          </div>
        )}
      </button>

      {/* Floating Menu Pod */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 z-50 w-72 animate-in fade-in slide-in-from-bottom-6 duration-300">
          <div className="nexus-card rounded-[2rem] p-4 shadow-2xl border-[var(--card-border)] overflow-hidden">
            {/* Header / ID Tag */}
            <div className="px-4 py-2 mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest nexus-text-muted">
                Communication Node
              </span>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30" />
              </div>
            </div>

            <div className="space-y-2">
              {actions.map((action, idx) => {
                const Content = (
                  <>
                    <div className={`p-2 rounded-lg ${action.color} text-white`}>
                      <action.icon size={18} />
                    </div>
                    <span className="flex-1 text-sm font-bold nexus-text-main">{action.label}</span>
                    <ArrowRight size={14} className="nexus-text-muted opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                  </>
                )

                return action.isLink ? (
                  <Link
                    key={idx}
                    href={action.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[var(--card-bg)] border border-transparent hover:border-[var(--card-border)] transition-all group"
                  >
                    {Content}
                  </Link>
                ) : (
                  <a
                    key={idx}
                    href={action.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[var(--card-bg)] border border-transparent hover:border-[var(--card-border)] transition-all group"
                  >
                    {Content}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop - Blur only the background slightly */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-white/20 dark:bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}