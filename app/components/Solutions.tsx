'use client'

import { Code, Users, BarChart, Headphones } from 'lucide-react'
import Link from 'next/link'

export default function Solutions() {
  const solutions = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Digital Product Development",
      description: "From concept to launch, we build custom digital products tailored to your specific business needs.",
      highlights: [
        "Custom web applications",
        "Business systems & platforms",
        "Mobile-responsive solutions",
        "Scalable architectures"
      ],
      ctaText: "Explore Development",
      link: "/services#development"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Digital Workforce Solutions",
      description: "Extend your team with our skilled Filipino professionals who integrate seamlessly with your operations.",
      highlights: [
        "Virtual Assistant teams",
        "Technical support specialists",
        "Process automation experts",
        "Operational efficiency"
      ],
      ctaText: "Build Your Team",
      link: "/services#workforce"
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Technology Transformation",
      description: "Navigate digital change with confidence. We help modernize systems and implement new technologies.",
      highlights: [
        "Digital strategy consulting",
        "Legacy system modernization",
        "Innovation implementation",
        "Technology roadmap planning"
      ],
      ctaText: "Transform Your Tech",
      link: "/services#transformation"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Ongoing Digital Partnership",
      description: "Digital success requires continuous attention. We ensure your solutions keep delivering value.",
      highlights: [
        "Maintenance & support",
        "Performance optimization",
        "Growth-focused iterations",
        "Strategic guidance"
      ],
      ctaText: "Partner With Us",
      link: "/services#partnership"
    }
  ]

  return (
    <section id="solutions" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Our Solutions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            End-to-end digital partnership for businesses at every stage
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <div className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-300">
                  <div className="text-blue-600">
                    {solution.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                <p className="text-gray-600 mb-6">{solution.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {solution.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  href={solution.link}
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold group/link"
                >
                  {solution.ctaText}
                  <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}