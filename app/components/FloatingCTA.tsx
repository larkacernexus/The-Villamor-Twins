'use client'

import { MessageSquare, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center shadow-2xl z-40 transition-all duration-300 hover:scale-110 ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-8 z-40 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl p-4 space-y-3 min-w-[200px]">
            <Link
              href="/contact"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Schedule Call
            </Link>
            <a
              href="mailto:hello@larkacer-nexus.com"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Email Us
            </a>
            <a
              href="tel:+639171234567"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-500 text-white font-medium hover:bg-purple-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Call Now
            </a>
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}