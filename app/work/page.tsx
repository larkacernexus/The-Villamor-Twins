'use client'

import { ShoppingCart, Building2, Users, Globe, Calendar, ChevronLeft, ChevronRight, ExternalLink, Filter, Star } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedCase, setSelectedCase] = useState<number | null>(null)

  const caseStudies = [
    {
      id: 1,
      category: "E-commerce Platform",
      title: "Retail Revolution",
      client: "Fashion Retail Co.",
      description: "Complete digital transformation of a traditional fashion retailer into an omnichannel powerhouse.",
      challenge: "Outdated systems, poor mobile experience, fragmented customer data.",
      solution: "Custom e-commerce platform with mobile-first design, integrated CRM, and advanced analytics.",
      results: [
        { metric: "Sales Increase", value: "40%" },
        { metric: "Mobile Traffic", value: "65%" },
        { metric: "Customer Retention", value: "+35%" },
        { metric: "Load Time", value: "-60%" }
      ],
      technologies: ["React", "Node.js", "MongoDB", "AWS", "Stripe"],
      duration: "3 Months",
      team: "6 Specialists",
      link: "/work/retail-revolution",
      featured: true,
      tags: ["E-commerce", "Mobile", "Analytics"],
      color: "from-orange-500 to-red-500"
    },
    {
      id: 2,
      category: "Business Portal",
      title: "Operational Excellence",
      client: "Manufacturing Inc.",
      description: "Internal business portal that streamlined operations and unified disparate systems.",
      challenge: "Manual processes, disconnected systems, lack of real-time visibility.",
      solution: "Comprehensive portal with workflow automation, real-time dashboards, and integrated reporting.",
      results: [
        { metric: "Efficiency Gain", value: "60%" },
        { metric: "Process Time", value: "-45%" },
        { metric: "Error Reduction", value: "75%" },
        { metric: "Cost Savings", value: "$120K/year" }
      ],
      technologies: ["Next.js", "Python", "PostgreSQL", "Docker", "Redis"],
      duration: "4 Months",
      team: "8 Specialists",
      link: "/work/operational-excellence",
      featured: true,
      tags: ["Automation", "Analytics", "Integration"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      category: "Digital Workforce",
      title: "Team Transformation",
      client: "Financial Services Ltd.",
      description: "Dedicated digital team that integrated seamlessly with client operations.",
      challenge: "High operational costs, talent gaps, inconsistent service delivery.",
      solution: "Managed team of specialized professionals with structured processes and KPIs.",
      results: [
        { metric: "Cost Reduction", value: "35%" },
        { metric: "Team Size", value: "12 Members" },
        { metric: "Coverage", value: "24/7" },
        { metric: "Quality Score", value: "98%" }
      ],
      technologies: ["Team Management", "Process Design", "KPI Tracking", "Training"],
      duration: "Ongoing",
      team: "12 Specialists",
      link: "/work/team-transformation",
      featured: true,
      tags: ["Team Augmentation", "Process", "Management"],
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      category: "Healthcare Platform",
      title: "Patient Care System",
      client: "Healthcare Provider",
      description: "Digital platform for patient management and healthcare service delivery.",
      challenge: "Paper-based systems, patient data silos, inefficient appointment scheduling.",
      solution: "Secure patient portal with appointment scheduling, medical records, and telemedicine.",
      results: [
        { metric: "Patient Satisfaction", value: "+42%" },
        { metric: "Admin Time", value: "-55%" },
        { metric: "Appointment No-shows", value: "-30%" },
        { metric: "Data Accuracy", value: "99%" }
      ],
      technologies: ["React", "TypeScript", "Firebase", "Twilio", "HIPAA"],
      duration: "5 Months",
      team: "10 Specialists",
      link: "/work/patient-care-system",
      featured: false,
      tags: ["Healthcare", "Security", "Mobile"],
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 5,
      category: "Education Platform",
      title: "Learning Management",
      client: "Educational Institution",
      description: "Comprehensive learning management system for online education.",
      challenge: "Outdated LMS, poor user experience, limited analytics.",
      solution: "Modern LMS with interactive features, analytics dashboard, and mobile access.",
      results: [
        { metric: "Student Engagement", value: "+50%" },
        { metric: "Course Completion", value: "+38%" },
        { metric: "Teacher Efficiency", value: "+45%" },
        { metric: "Platform Uptime", value: "99.9%" }
      ],
      technologies: ["Vue.js", "Laravel", "MySQL", "WebRTC", "AWS"],
      duration: "6 Months",
      team: "9 Specialists",
      link: "/work/learning-management",
      featured: false,
      tags: ["Education", "LMS", "Mobile"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      category: "Real Estate Portal",
      title: "Property Management",
      client: "Real Estate Group",
      description: "Digital platform for property listings, management, and client interactions.",
      challenge: "Fragmented listings, manual processes, poor client communication.",
      solution: "Unified portal with property management, CRM integration, and virtual tours.",
      results: [
        { metric: "Property Views", value: "+300%" },
        { metric: "Lead Conversion", value: "+25%" },
        { metric: "Management Time", value: "-40%" },
        { metric: "Client Satisfaction", value: "96%" }
      ],
      technologies: ["Next.js", "NestJS", "MongoDB", "Mapbox", "Stripe"],
      duration: "4 Months",
      team: "7 Specialists",
      link: "/work/property-management",
      featured: false,
      tags: ["Real Estate", "CRM", "Mobile"],
      color: "from-amber-500 to-orange-500"
    }
  ]

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'portal', label: 'Business Portals' },
    { id: 'team', label: 'Digital Teams' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'education', label: 'Education' }
  ]

  const testimonials = [
    {
      quote: "The team delivered beyond expectations. Our retail transformation was seamless and continues to drive growth.",
      author: "Sarah Chen",
      role: "Retail Director",
      company: "Fashion Retail Co.",
      rating: 5,
      project: "Retail Revolution"
    },
    {
      quote: "Operational efficiency skyrocketed. The portal has become indispensable to our daily operations.",
      author: "Michael Rodriguez",
      role: "Operations Head",
      company: "Manufacturing Inc.",
      rating: 5,
      project: "Operational Excellence"
    },
    {
      quote: "Cost savings were impressive, but the quality and dedication of the team were the real differentiators.",
      author: "David Park",
      role: "CFO",
      company: "Financial Services Ltd.",
      rating: 5,
      project: "Team Transformation"
    }
  ]

  const filteredCases = caseStudies.filter(caseStudy => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'featured') return caseStudy.featured
    if (activeFilter === 'ecommerce') return caseStudy.category === 'E-commerce Platform'
    if (activeFilter === 'portal') return caseStudy.category === 'Business Portal'
    if (activeFilter === 'team') return caseStudy.category === 'Digital Workforce'
    if (activeFilter === 'healthcare') return caseStudy.category === 'Healthcare Platform'
    if (activeFilter === 'education') return caseStudy.category === 'Education Platform'
    return false
  })

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
                <Star className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Our Portfolio</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Transformative Work
                </span>
                <br />
                <span className="text-gray-800">That Drives Results</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Explore our portfolio of successful digital transformations across industries. 
                Each project tells a story of innovation, partnership, and measurable impact.
              </p>
              
              <div className="flex items-center justify-center gap-3 text-gray-600">
                <Globe className="w-5 h-5" />
                <span>Across 6+ Industries</span>
                <span className="text-gray-300">•</span>
                <Calendar className="w-5 h-5" />
                <span>50+ Projects Delivered</span>
                <span className="text-gray-300">•</span>
                <Star className="w-5 h-5 text-yellow-500" />
                <span>98% Satisfaction</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Portfolio */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            {/* Filter Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Filter className="w-5 h-5 text-gray-600" />
                  <h2 className="text-2xl font-bold text-gray-800">Filter Projects</h2>
                </div>
                <div className="text-gray-600">
                  Showing {filteredCases.length} of {caseStudies.length} projects
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      activeFilter === filter.id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCases.map((caseStudy) => (
                <div 
                  key={caseStudy.id}
                  className={`group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                    selectedCase === caseStudy.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => setSelectedCase(caseStudy.id)}
                >
                  {caseStudy.featured && (
                    <div className="absolute top-4 left-4 z-10">
                      <div className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-semibold rounded-full">
                        Featured
                      </div>
                    </div>
                  )}
                  
                  {/* Card Header */}
                  <div className={`h-48 bg-gradient-to-r ${caseStudy.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800">
                          {caseStudy.category}
                        </span>
                        <div className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800">
                          {caseStudy.duration}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <span className="text-sm">For</span>
                      <span className="font-semibold">{caseStudy.client}</span>
                    </div>
                    
                    <p className="text-gray-600 mb-6 line-clamp-2">{caseStudy.description}</p>
                    
                    {/* Results Preview */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {caseStudy.results.slice(0, 2).map((result, idx) => (
                        <div key={idx} className="text-center p-3 bg-gray-50 rounded-xl">
                          <div className={`text-lg font-bold bg-gradient-to-r ${caseStudy.color} bg-clip-text text-transparent`}>
                            {result.value}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">{result.metric}</div>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {caseStudy.tags.map((tag, idx) => (
                          <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        {caseStudy.team} Team
                      </div>
                      <Link 
                        href={caseStudy.link}
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold group/link"
                      >
                        Case Study
                        <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredCases.length === 0 && (
              <div className="text-center py-16">
                <div className="text-gray-400 mb-4">No projects found with the selected filter</div>
                <button
                  onClick={() => setActiveFilter('all')}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  View all projects
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Client <span className="text-blue-600">Testimonials</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Hear directly from our partners about their experience working with us
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Rating */}
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-gray-700 italic mb-8 leading-relaxed">"{testimonial.quote}"</p>
                  
                  {/* Author */}
                  <div className="border-t border-gray-100 pt-6">
                    <div className="font-bold text-gray-900">{testimonial.author}</div>
                    <div className="text-gray-600 text-sm">{testimonial.role}</div>
                    <div className="text-gray-500 text-sm mt-1">{testimonial.company}</div>
                    <div className="mt-3">
                      <Link 
                        href={`/work/${testimonial.project.toLowerCase().replace(/ /g, '-')}`}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium inline-flex items-center gap-1"
                      >
                        View project
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Add Your Success Story?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Let's work together to create your own case study of digital transformation and business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-3"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Start Your Project
                </Link>
                <Link 
                  href="/approach" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 inline-flex items-center justify-center gap-3"
                >
                  <Building2 className="w-5 h-5" />
                  Our Approach
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}