'use client'

import { Cloud, Users, Shield, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function CaseStudies() {
  const caseStudies = [
    {
      icon: <Cloud className="w-8 h-8" />,
      category: 'Cloud Migration',
      title: 'FinTech Scaling',
      description: 'Migrated legacy infrastructure to AWS, reducing costs by 60% while improving performance.',
      results: ['60% Cost Reduction', '99.9% Uptime', '3x Performance']
    },
    {
      icon: <Users className="w-8 h-8" />,
      category: 'Digital Workforce',
      title: 'E-commerce Expansion',
      description: 'Built a 15-person dedicated team that increased operational efficiency by 200%.',
      results: ['200% Efficiency', '15 Team Members', '24/7 Coverage']
    },
    {
      icon: <Shield className="w-8 h-8" />,
      category: 'Cybersecurity',
      title: 'Healthcare Security',
      description: 'Implemented comprehensive security framework achieving HIPAA compliance in 90 days.',
      results: ['HIPAA Compliant', 'Zero Breaches', '90-Day Implementation']
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-400/20 text-blue-200 rounded-full text-sm font-semibold mb-4">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Transformative Results
          </h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            See how we've helped businesses achieve digital transformation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-400/30 hover:bg-white/10 transition-all duration-300 overflow-hidden group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {caseStudy.icon}
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold mb-4">
                  {caseStudy.category}
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{caseStudy.title}</h3>
                <p className="text-blue-200 mb-6">{caseStudy.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {caseStudy.results.map((result, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-sm"
                    >
                      {result}
                    </span>
                  ))}
                </div>
                
                <Link 
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-white hover:text-blue-300 font-semibold group/link"
                >
                  Read Case Study
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}