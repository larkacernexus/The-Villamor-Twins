'use client'

import { ShoppingCart, Building2, TrendingUp, Users, Zap, Globe, ArrowRight, BarChart3, Target, Award, ChevronDown, ChevronUp } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Work() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [expandedCard, setExpandedCard] = useState<number | null>(null)

  const caseStudies = [
    {
      id: 1,
      icon: <ShoppingCart className="w-8 h-8 md:w-10 md:h-10" />,
      category: "E-commerce Platform",
      title: "Retail Revolution: 40% Sales Surge",
      description: "Transformed a traditional retailer into a digital powerhouse with a custom e-commerce platform that delivers seamless shopping experiences across all devices.",
      challenge: "Fragmented online presence, poor mobile experience, and limited analytics.",
      solution: "Built a responsive e-commerce platform with integrated analytics and mobile-first design.",
      results: [
        { label: "Sales Increase", value: "40%", icon: <TrendingUp className="w-3 h-3 md:w-4 md:h-4" /> },
        { label: "Mobile Traffic", value: "65%", icon: <Globe className="w-3 h-3 md:w-4 md:h-4" /> },
        { label: "Conversion Rate", value: "+28%", icon: <BarChart3 className="w-3 h-3 md:w-4 md:h-4" /> }
      ],
      timeline: "3 Months",
      tags: ["E-commerce", "Mobile-First", "Analytics"],
      link: "/work#retail",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10"
    },
    {
      id: 2,
      icon: <Building2 className="w-8 h-8 md:w-10 md:h-10" />,
      category: "Business Portal",
      title: "Operational Excellence: 60% Efficiency Boost",
      description: "Developed a comprehensive internal portal that unified disparate systems, automated workflows, and provided real-time business intelligence.",
      challenge: "Disconnected systems, manual processes, and lack of real-time visibility.",
      solution: "Created a unified portal with workflow automation and integrated reporting dashboards.",
      results: [
        { label: "Efficiency Gain", value: "60%", icon: <Zap className="w-3 h-3 md:w-4 md:h-4" /> },
        { label: "Process Time", value: "-45%", icon: <Target className="w-3 h-3 md:w-4 md:h-4" /> },
        { label: "Error Reduction", value: "75%", icon: <Award className="w-3 h-3 md:w-4 md:h-4" /> }
      ],
      timeline: "4 Months",
      tags: ["Automation", "Analytics", "Integration"],
      link: "/work#portal",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10"
    },
    {
      id: 3,
      icon: <Users className="w-8 h-8 md:w-10 md:h-10" />,
      category: "Digital Workforce",
      title: "Team Transformation: 35% Cost Optimization",
      description: "Assembled and managed a dedicated digital team that seamlessly integrated with client operations, driving efficiency while reducing costs.",
      challenge: "High operational costs, talent gaps, and inconsistent service delivery.",
      solution: "Deployed a managed team of specialized professionals with structured processes.",
      results: [
        { label: "Cost Reduction", value: "35%", icon: <TrendingUp className="w-3 h-3 md:w-4 md:h-4" /> },
        { label: "Team Members", value: "12", icon: <Users className="w-3 h-3 md:w-4 md:h-4" /> },
        { label: "Coverage", value: "24/7", icon: <Globe className="w-3 h-3 md:w-4 md:h-4" /> }
      ],
      timeline: "Ongoing",
      tags: ["Team Augmentation", "Process", "Management"],
      link: "/work#team",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10"
    }
  ]

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'portal', label: 'Portals' },
    { id: 'team', label: 'Teams' }
  ]

  const testimonials = [
    {
      quote: "The team delivered beyond our expectations. Our sales transformation was seamless and impactful.",
      author: "Sarah Chen",
      role: "Retail Director"
    },
    {
      quote: "Operational efficiency skyrocketed. The portal has become our business's nervous system.",
      author: "Michael Rodriguez",
      role: "Operations Head"
    },
    {
      quote: "Cost savings were substantial, but the quality improvement was the real game-changer.",
      author: "David Park",
      role: "CFO"
    }
  ]

  const toggleCardExpansion = (id: number) => {
    setExpandedCard(expandedCard === id ? null : id)
  }

  return (
    <section className="py-10 md:py-20 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto">
        {/* Header with Impact Metrics - Mobile Optimized */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-700 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-6">
            <Award className="w-3 h-3 md:w-4 md:h-4" />
            <span className="hidden sm:inline">Proven Track Record</span>
            <span className="sm:hidden">Proven Results</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 font-heading px-2">
            <span className="heading-gradient">Transformative</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Success
            </span>
          </h2>
          
          <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 md:mb-12 px-2">
            Real results from real partnerships. See how we've helped businesses achieve remarkable digital transformation.
          </p>

          {/* Impact Stats - Mobile Stacked */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mb-12 md:mb-16">
            <div className="text-center p-4 md:p-6 bg-white rounded-xl md:rounded-2xl shadow">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-600 mb-1 md:mb-2">40%</div>
              <div className="text-xs md:text-sm text-gray-700 font-medium">Efficiency Gain</div>
            </div>
            <div className="text-center p-4 md:p-6 bg-white rounded-xl md:rounded-2xl shadow">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-600 mb-1 md:mb-2">3.2x</div>
              <div className="text-xs md:text-sm text-gray-700 font-medium">Average ROI</div>
            </div>
            <div className="col-span-2 md:col-span-1 text-center p-4 md:p-6 bg-white rounded-xl md:rounded-2xl shadow">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-600 mb-1 md:mb-2">98%</div>
              <div className="text-xs md:text-sm text-gray-700 font-medium">Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs - Mobile Scrollable */}
        <div className="flex md:flex-wrap overflow-x-auto pb-4 mb-8 md:mb-12 hide-scrollbar">
          <div className="flex gap-2 md:gap-4 min-w-max px-2 md:px-0">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 whitespace-nowrap ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid - Mobile Stacked */}
        <div className="space-y-6 md:space-y-0 md:grid md:grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
          {caseStudies.map((study) => (
            <div 
              key={study.id}
              className="relative"
              onMouseEnter={() => setHoveredCard(study.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card - Mobile Optimized */}
              <div className={`relative bg-white rounded-2xl md:rounded-3xl shadow-lg md:shadow-xl transition-all duration-300 overflow-hidden ${
                hoveredCard === study.id ? 'md:scale-[1.02]' : ''
              }`}>
                
                {/* Header with Icon - Mobile Stack */}
                <div className={`p-5 md:p-8 ${study.bgColor} relative`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold mb-3 md:mb-4 bg-gradient-to-r ${study.color} text-white`}>
                        {study.category}
                      </span>
                      <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-4 pr-12 md:pr-16">{study.title}</h3>
                      
                      {/* Tags - Mobile Wrap */}
                      <div className="flex flex-wrap gap-1.5 md:gap-2 mt-3">
                        {study.tags.map((tag, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                        <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                          {study.timeline}
                        </span>
                      </div>
                    </div>
                    
                    {/* Icon - Mobile Smaller */}
                    <div className={`w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-xl md:rounded-2xl bg-gradient-to-r ${study.color} flex items-center justify-center text-white ml-2`}>
                      {study.icon}
                    </div>
                  </div>
                </div>

                {/* Content - Mobile Optimized */}
                <div className="p-5 md:p-8">
                  <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">{study.description}</p>
                  
                  {/* Expand/Collapse Button for Mobile */}
                  <button
                    onClick={() => toggleCardExpansion(study.id)}
                    className="md:hidden w-full py-3 flex items-center justify-center gap-2 text-blue-600 font-medium mb-4"
                  >
                    {expandedCard === study.id ? 'Show Less' : 'View Details'}
                    {expandedCard === study.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {/* Challenge & Solution - Collapsible on Mobile */}
                  <div className={`transition-all duration-300 mb-4 md:mb-6 ${
                    expandedCard === study.id || hoveredCard === study.id 
                      ? 'max-h-96 md:max-h-40 opacity-100' 
                      : 'max-h-0 md:max-h-0 opacity-0 md:opacity-0 overflow-hidden'
                  }`}>
                    <div className="space-y-3 md:space-y-4">
                      <div>
                        <h4 className="text-xs md:text-sm font-semibold text-gray-500 mb-1">Challenge</h4>
                        <p className="text-gray-700 text-xs md:text-sm">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-xs md:text-sm font-semibold text-gray-500 mb-1">Solution</h4>
                        <p className="text-gray-700 text-xs md:text-sm">{study.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Results - Always Visible, Mobile Optimized */}
                  <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="text-center p-2 md:p-0">
                        <div className={`text-lg md:text-xl lg:text-2xl font-bold mb-1 bg-gradient-to-r ${study.color} bg-clip-text text-transparent`}>
                          {result.value}
                        </div>
                        <div className="flex flex-col items-center gap-0.5 md:gap-1 text-[10px] md:text-xs text-gray-600">
                          {result.icon}
                          <span className="text-center leading-tight">{result.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button - Full Width on Mobile */}
                  <Link 
                    href={study.link}
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 md:py-3 rounded-lg md:rounded-xl font-semibold transition-all duration-300 text-sm md:text-base ${
                      hoveredCard === study.id || expandedCard === study.id
                        ? `bg-gradient-to-r ${study.color} text-white shadow`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    View Case Study
                    <ArrowRight className={`w-3 h-3 md:w-4 md:h-4 transition-transform duration-300 ${
                      hoveredCard === study.id || expandedCard === study.id ? 'translate-x-1' : ''
                    }`} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials - Mobile Stacked */}
        <div className="mb-12 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-4">Client Success Stories</h3>
            <p className="text-sm md:text-base text-gray-600">Hear directly from businesses we've transformed</p>
          </div>

          <div className="space-y-6 md:space-y-0 md:grid md:grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl shadow hover:shadow-md md:hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-yellow-400 mb-4 md:mb-6 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm md:text-base lg:text-lg text-gray-700 italic mb-4 md:mb-6">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold text-gray-900 text-sm md:text-base">{testimonial.author}</div>
                  <div className="text-gray-600 text-xs md:text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA - Mobile Optimized */}
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-6 md:p-8 lg:p-12 text-white">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 md:w-64 md:h-64 bg-white rounded-full blur-2xl md:blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 md:w-64 md:h-64 bg-white rounded-full blur-2xl md:blur-3xl"></div>
          </div>

          <div className="relative z-10 text-center">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-6">
              Ready for Your Success Story?
            </h3>
            <p className="text-blue-100 text-sm md:text-base lg:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              Let's create your own case study of digital transformation and business growth.
            </p>
            <div className="flex flex-col gap-3 md:gap-4">
              <Link
                href="/contact"
                className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 md:py-4 px-6 md:px-8 rounded-full text-sm md:text-base lg:text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2 md:gap-3"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Link>
              <Link
                href="/work"
                className="bg-transparent border border-white md:border-2 text-white hover:bg-white/10 font-bold py-3 md:py-4 px-6 md:px-8 rounded-full text-sm md:text-base lg:text-lg transition-all duration-300 inline-flex items-center justify-center gap-2 md:gap-3"
              >
                View All Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Scroll Indicator */}
      <div className="md:hidden text-center mt-8">
        <div className="inline-flex items-center gap-1 text-gray-400 text-sm">
          <span className="animate-bounce">👇</span>
          <span>Swipe to see more</span>
          <span className="animate-bounce">👇</span>
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        /* Better touch targets for mobile */
        @media (max-width: 768px) {
          button, a {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>
    </section>
  )
}