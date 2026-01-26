'use client'

import { MessageSquare, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const contactOptions = [
    { label: 'Schedule Call', href: '/contact', color: 'bg-blue-500' },
    { label: 'Live Chat', href: '#', color: 'bg-green-500' },
    { label: 'Email Us', href: 'mailto:hello@larkacer-nexus.com', color: 'bg-purple-500' },
    { label: 'Quick Quote', href: '/contact#quote', color: 'bg-amber-500' }
  ]

  if (!isVisible) return null

  return (
    <>
      {/* Main Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center shadow-2xl z-40 transition-all duration-300 hover:scale-110 hover:shadow-3xl ${
          isOpen ? 'rotate-45' : ''
        }`}
        aria-label="Contact options"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6" />
        )}
      </button>

      {/* Contact Options */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 z-40 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl p-4 space-y-3 min-w-[200px]">
            {contactOptions.map((option, index) => (
              <Link
                key={index}
                href={option.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-white font-medium transition-transform duration-300 hover:scale-105 ${option.color}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="flex-1">{option.label}</span>
                <div className="w-2 h-2 bg-white/30 rounded-full"></div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}