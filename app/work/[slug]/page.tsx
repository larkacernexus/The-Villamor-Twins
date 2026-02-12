'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { 
  ArrowLeft, 
  CheckCircle2, 
  Cpu, 
  Globe, 
  Shield, 
  Zap, 
  BarChart3 
} from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

// This data would ideally come from a CMS or a separate data file
const projectData = {
  'retail-revolution': {
    title: "Retail Revolution",
    client: "Confidential Fashion Group",
    category: "E-commerce Platform",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600",
    stats: [
      { label: "Revenue", value: "+40%" },
      { label: "Mobile Conv.", value: "65%" },
      { label: "Latency", value: "-60%" }
    ],
    overview: "We transformed a monolithic legacy system into a high-speed headless commerce architecture. The goal was to eliminate checkout friction and prepare the brand for global scaling.",
    challenge: "The existing platform suffered from 'database locking' during high-traffic drops, causing a 15% cart abandonment rate.",
    solution: "Implemented a distributed microservices architecture using Next.js and a global edge network to ensure 0ms perceived latency.",
  },
  'operational-excellence': {
    title: "Operational Excellence",
    client: "Industrial Systems Inc.",
    category: "Enterprise Portal",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600",
    stats: [
      { label: "Efficiency", value: "60%" },
      { label: "Error Rate", value: "-75%" },
      { label: "Cost Saved", value: "$120K" }
    ],
    overview: "A unified business intelligence nexus designed to harmonize fragmented manufacturing workflows across three continents.",
    challenge: "Data silos prevented real-time decision making, leading to inventory surpluses and shipping delays.",
    solution: "Built a custom ERP integration layer with real-time WebSocket updates and predictive analytics for supply chain health.",
  },
  'team-transformation': {
    title: "Team Transformation",
    client: "Global Fintech Partners",
    category: "Financial Ecosystem",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600",
    stats: [
      { label: "Deployment", value: "3x Faster" },
      { label: "Uptime", value: "99.99%" },
      { label: "ROI", value: "210%" }
    ],
    overview: "Scaling a fintech leader's engineering capacity by integrating a high-performance managed pod focused on security-first features.",
    challenge: "The client needed to ship ISO-compliant features faster than their internal team could scale.",
    solution: "Deployed a 'Nexus Managed Pod' that took full ownership of the transaction ledger microservice, using Rust for maximum safety.",
  }
}

export default function CaseStudyPage() {
  const params = useParams()
  const slug = params.slug as string
  const data = projectData[slug as keyof typeof projectData]

  if (!data) return <div className="p-20 nexus-text-main">Project Not Found</div>

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Header />
      
      <main className="pt-32 pb-20">
        {/* --- Back Link --- */}
        <div className="container mx-auto px-6 mb-12">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600 hover:gap-4 transition-all">
            <ArrowLeft size={16} /> Back to Engagements
          </Link>
        </div>

        {/* --- Hero Section --- */}
        <section className="container mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <div>
              <p className="text-blue-600 font-bold text-xs uppercase tracking-[0.3em] mb-4">{data.category}</p>
              <h1 className="text-5xl md:text-7xl font-heading font-bold nexus-text-main tracking-tighter mb-8 leading-[0.9]">
                {data.title}
              </h1>
              <div className="flex flex-wrap gap-10">
                {data.stats.map((s, i) => (
                  <div key={i}>
                    <div className="text-4xl font-bold nexus-text-main tracking-tighter">{s.value}</div>
                    <div className="text-[10px] nexus-text-muted uppercase tracking-widest font-bold">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="nexus-text-muted text-lg font-light leading-relaxed border-l border-[var(--card-border)] pl-8">
              {data.overview}
            </div>
          </div>
        </section>

        {/* --- Featured Image --- */}
        <section className="container mx-auto px-6 mb-32">
          <div className="relative aspect-[21/9] rounded-[3rem] overflow-hidden border border-[var(--card-border)] shadow-2xl">
             <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)]/40 to-transparent" />
          </div>
        </section>

        {/* --- Deep Dive Content --- */}
        <section className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-2xl font-bold nexus-text-main mb-6 flex items-center gap-3">
                <Shield className="text-blue-600" size={24} /> The Challenge
              </h2>
              <p className="nexus-text-muted leading-relaxed mb-8">{data.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold nexus-text-main mb-6 flex items-center gap-3">
                <Cpu className="text-blue-600" size={24} /> The Solution
              </h2>
              <p className="nexus-text-muted leading-relaxed">{data.solution}</p>
            </div>
          </div>
          
          {/* Key Deliverables Card */}
          <div className="mt-20 nexus-card p-12 rounded-[3rem] border-[var(--card-border)]">
             <h3 className="text-xl font-bold nexus-text-main mb-8">System Milestones</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {['Architecture Audit', 'Migration Pipeline', 'Edge Deployment', 'Stress Testing', 'ISO Compliance', 'Zero-Downtime Cutover'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 nexus-text-muted text-sm font-medium">
                   <CheckCircle2 size={18} className="text-blue-600" /> {item}
                 </div>
               ))}
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}