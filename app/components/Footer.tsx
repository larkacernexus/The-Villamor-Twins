'use client'

import { 
  Linkedin, 
  Twitter, 
  Mail,
  Phone,
  MapPin,
  Clock,
  Send
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const currentYear = new Date().getFullYear()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  const solutions = [
    { name: 'Digital Product Development', href: '/services#development' },
    { name: 'Digital Workforce Solutions', href: '/services#workforce' },
    { name: 'Technology Transformation', href: '/services#transformation' },
    { name: 'Ongoing Partnership', href: '/services#partnership' }
  ]

  const company = [
    { name: 'Our Approach', href: '/approach' },
    { name: 'Our Work', href: '/work' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-950 text-white">
      <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">LN</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold font-heading">
                    Larkacer<span className="text-blue-400">-Nexus</span>
                  </span>
                  <span className="text-sm text-gray-400 uppercase tracking-wider">
                    Digital Solutions
                  </span>
                </div>
              </div>
            </Link>
            
            <p className="text-gray-400 mb-8">
              Your partner in digital innovation and growth. Bridging ideas to digital reality with Filipino excellence.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center text-gray-300 hover:text-white transition-colors duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center text-gray-300 hover:text-white transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center text-gray-300 hover:text-white transition-colors duration-300">
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-300"
              >
                {submitted ? '✓' : <Send className="w-4 h-4" />}
              </button>
            </form>
            {submitted && (
              <p className="mt-2 text-green-400 text-sm">
                Thank you for subscribing!
              </p>
            )}
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2">
              Solutions
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500"></span>
            </h3>
            <ul className="space-y-3">
              {solutions.map((solution, index) => (
                <li key={index}>
                  <Link 
                    href={solution.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {solution.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2">
              Company
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500"></span>
            </h3>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <li key={index}>
                  <Link 
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2">
              Connect
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500"></span>
            </h3>
            <address className="not-italic space-y-4">
              <p className="flex items-start gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>hello@larkacer-nexus.com</span>
              </p>
              <p className="flex items-start gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>+63 917 123 4567</span>
              </p>
              <p className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>Philippines</span>
              </p>
              <p className="flex items-start gap-3 text-gray-400">
                <Clock className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>24/7 Support Available</span>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            <p>&copy; {currentYear} Larkacer-Nexus Digital Solutions. All rights reserved.</p>
            <p className="mt-1">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              {' • '}
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </p>
          </div>
          
          <div className="text-gray-400 text-sm">
            <span>Made with ❤️ in the Philippines</span>
          </div>
        </div>
      </div>
    </footer>
  )
}