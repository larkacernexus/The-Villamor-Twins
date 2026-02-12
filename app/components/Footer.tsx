'use client'

import { 
  Linkedin, 
  Twitter, 
  Mail,
  MapPin,
  Clock,
  Send,
  Shield,
  Code2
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
    { name: 'Product Engineering', href: '/services#development' },
    { name: 'Managed Tech Pods', href: '/services#workforce' },
    { name: 'Infra Transformation', href: '/services#transformation' },
    { name: 'Legacy Modernization', href: '/services#modernization' }
  ]

  const company = [
    { name: 'Nexus Protocol', href: '/approach' },
    { name: 'Deployment Work', href: '/work' },
    { name: 'Engineering Team', href: '/about' },
    { name: 'Contact Command', href: '/contact' }
  ]

  return (
    // We use the body background variable to ensure it matches the rest of the site
    <footer className="relative transition-colors duration-500 border-t border-[var(--card-border)] bg-[var(--bg-main)]">
      
      {/* Top Protocol Strip */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 opacity-50" />

      <div className="container mx-auto px-6 md:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand Engine */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="group inline-block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-[15deg] transition-transform">
                  <Code2 className="text-white w-7 h-7" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-heading font-bold nexus-text-main tracking-tighter">
                    Larkacer<span className="text-blue-600">-Nexus</span>
                  </span>
                  <span className="text-[10px] text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] font-bold">
                    System Intelligence
                  </span>
                </div>
              </div>
            </Link>
            
            <p className="nexus-text-muted font-light leading-relaxed max-w-sm">
              Engineering high-availability systems with Filipino technical excellence. Bridging the gap between strategy and bare-metal execution.
            </p>

            {/* Terminal Newsletter */}
            <div className="space-y-4">
              <div className="text-[10px] uppercase tracking-widest nexus-text-muted font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                Network Subscription
              </div>
              <form onSubmit={handleSubmit} className="relative group max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@enterprise.com"
                  className="w-full px-5 py-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl nexus-text-main placeholder-gray-400 focus:outline-none focus:border-blue-500/50 transition-all font-mono text-sm"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-all"
                >
                  {submitted ? '✓' : <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>
          </div>

          {/* Nav Blocks */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold nexus-text-main mb-8 border-l-2 border-blue-600 pl-4">Protocol</h4>
            <ul className="space-y-4">
              {solutions.map((item, i) => (
                <li key={i}>
                  <Link href={item.href} className="nexus-text-muted hover:text-blue-600 transition-colors text-sm flex items-center gap-2 group">
                    <div className="w-0 h-[1px] bg-blue-600 group-hover:w-3 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold nexus-text-main mb-8 border-l-2 border-blue-600 pl-4">Operations</h4>
            <ul className="space-y-4">
              {company.map((item, i) => (
                <li key={i}>
                  <Link href={item.href} className="nexus-text-muted hover:text-blue-600 transition-colors text-sm flex items-center gap-2 group">
                    <div className="w-0 h-[1px] bg-blue-600 group-hover:w-3 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Node */}
          <div className="lg:col-span-4">
            <div className="nexus-card rounded-[2rem] p-8 space-y-6">
              <h4 className="text-xs uppercase tracking-[0.25em] font-bold nexus-text-main">Direct Uplink</h4>
              <address className="not-italic space-y-4">
                <a href="mailto:hello@larkacer-nexus.com" className="flex items-center gap-4 nexus-text-muted hover:text-blue-600 transition-colors">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-mono">hello@larkacer-nexus.com</span>
                </a>
                <div className="flex items-center gap-4 nexus-text-muted">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Regional Hub: Manila, PH</span>
                </div>
                <div className="flex items-center gap-4 nexus-text-muted">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">24/7 Deployment Sync</span>
                </div>
              </address>
              
              <div className="flex gap-4 pt-4 border-t border-[var(--card-border)]">
                {[Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 nexus-card hover:bg-blue-600 rounded-xl flex items-center justify-center nexus-text-main hover:text-white transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="pt-12 border-t border-[var(--card-border)] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="nexus-text-muted text-[11px] uppercase tracking-widest font-medium">
            © {currentYear} Larkacer-Nexus • <span className="text-blue-600/60 font-bold">Hardened Systems</span>
          </div>
          
          <div className="flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold nexus-text-muted">
            <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms</Link>
            <div className="flex items-center gap-2 text-blue-600">
              <Shield className="w-3 h-3" />
              <span>ISO-27001</span>
            </div>
          </div>
          
          <div className="nexus-text-muted text-[11px] uppercase tracking-widest font-bold">
            Built in <span className="nexus-text-main underline decoration-blue-600/30">Philippines</span>
          </div>
        </div>
      </div>
    </footer>
  )
}