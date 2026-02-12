'use client'

import { 
  Code2, 
  Cpu, 
  Layers, 
  Shield, 
  Zap, 
  ChevronRight, 
  Terminal,
  Database,
  Cloud,
  RefreshCw, // Added for Modernization
  History    // Added for Legacy
} from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

export default function ServicesPage() {
  
  const services = [
    {
      id: "development",
      title: "Product Engineering",
      icon: Code2,
      tagline: "High-Availability Systems",
      description: "We don't just build apps; we engineer resilient digital infrastructure. From specialized Fintech ledgers to complex SaaS ecosystems, our development protocol focuses on scale and security.",
      features: ["Custom API Architecture", "Microservices Migration", "Real-time Data Sync", "Legacy Refactoring"],
      tech: ["Next.js", "Rust", "Go", "PostgreSQL"]
    },
    {
      id: "workforce",
      title: "Managed Tech Pods",
      icon: Cpu,
      tagline: "On-Demand Intelligence",
      description: "Scale your engineering velocity without the hiring friction. Our managed pods integrate directly into your workflow, operating as a high-performance extension of your internal team.",
      features: ["Sprint Autonomy", "Full-Stack Coverage", "Daily Sync & Governance", "Knowledge Transfer"],
      tech: ["Agile/Scrum", "CI/CD", "Jira/Linear", "Slack/Discord"]
    },
    {
      id: "transformation",
      title: "Infra Transformation",
      icon: Layers,
      tagline: "Cloud Native Evolution",
      description: "Modernize your stack for the 2026 market. We transition legacy on-prem systems into elastic, cloud-native environments that reduce overhead and increase deployment speed.",
      features: ["AWS/Azure Optimization", "Kubernetes Orchestration", "Zero-Trust Security", "Serverless Architecture"],
      tech: ["Docker", "Terraform", "Kubernetes", "Google Cloud"]
    },
    // --- NEW SECTION ADDED HERE ---
    {
      id: "modernization",
      title: "Legacy Modernization",
      icon: RefreshCw,
      tagline: "System Evolution Protocol",
      description: "Extracting value from aging architecture. We specialize in high-stakes migrations where we preserve your core business logic while rebuilding the engine for modern performance and security.",
      features: ["Monolith to Microservices", "Database Schema Evolution", "Frontend Decoupling", "Security Debt Mitigation"],
      tech: ["Node.js", "Python", "Kubernetes", "GraphQL"]
    }
  ]

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Header />
      
      <main className="pt-32">
        {/* --- Hero Header --- */}
        <section className="container mx-auto px-6 py-20 border-b border-[var(--card-border)]">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-heading font-bold nexus-text-main tracking-tighter mb-8">
              Technical <br />
              <span className="text-blue-600">Capabilities.</span>
            </h1>
            <p className="nexus-text-muted text-xl font-light leading-relaxed">
              Precision-engineered services designed to solve complex architectural challenges. 
              We operate at the intersection of business strategy and bare-metal execution.
            </p>
          </div>
        </section>

        {/* --- Services Mapping --- */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <section 
              key={service.id} 
              id={service.id} 
              className={`py-32 border-b border-[var(--card-border)] scroll-mt-24 transition-colors duration-500 ${
                index % 2 === 0 ? 'bg-transparent' : 'bg-blue-500/5'
              }`}
            >
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                  
                  {/* Service Info */}
                  <div className="lg:col-span-5 space-y-8">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-600/20 transition-transform hover:scale-110">
                      <service.icon size={32} />
                    </div>
                    <div>
                      <p className="text-blue-600 font-bold text-xs uppercase tracking-[0.3em] mb-3">
                        {service.tagline}
                      </p>
                      <h2 className="text-4xl md:text-5xl font-heading font-bold nexus-text-main tracking-tight">
                        {service.title}
                      </h2>
                    </div>
                    <p className="nexus-text-muted text-lg font-light leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {service.tech.map((t) => (
                        <span key={t} className="px-3 py-1 bg-[var(--card-bg)] border border-[var(--card-border)] nexus-text-muted text-[10px] font-bold uppercase tracking-widest rounded-lg">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Capability Details */}
                  <div className="lg:col-span-7">
                    <div className="nexus-card rounded-[3rem] p-10 md:p-16 border-[var(--card-border)] relative overflow-hidden">
                      <Terminal className="absolute top-8 right-8 text-blue-600/10 w-32 h-32" />
                      
                      <h3 className="text-xl font-bold nexus-text-main mb-10 flex items-center gap-3">
                        <Zap className="text-blue-600" size={20} /> Delivery Protocol
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                        {service.features.map((feature, i) => (
                          <div key={i} className="group">
                            <div className="flex items-center gap-4 nexus-text-main font-bold text-sm mb-2 group-hover:text-blue-600 transition-colors">
                              <span className="text-blue-600/40 font-mono text-xs">0{i + 1}</span>
                              {feature}
                            </div>
                            <div className="h-[1px] w-full bg-[var(--card-border)] group-hover:bg-blue-600/30 transition-colors" />
                          </div>
                        ))}
                      </div>

                      <button className="mt-16 w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 group shadow-lg shadow-blue-600/10">
                        Inquire About {service.title}
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}