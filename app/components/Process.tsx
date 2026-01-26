'use client'

import { Search, Users, Rocket, TrendingUp } from 'lucide-react'

export default function Process() {
  const steps = [
    {
      number: '01',
      icon: <Search className="w-8 h-8" />,
      title: 'Discovery & Strategy',
      description: 'Deep dive into your business objectives and technical requirements to craft a tailored solution.'
    },
    {
      number: '02',
      icon: <Users className="w-8 h-8" />,
      title: 'Team Assembly',
      description: 'Carefully match your needs with our top-tier Filipino professionals and technical experts.'
    },
    {
      number: '03',
      icon: <Rocket className="w-8 h-8" />,
      title: 'Execution & Delivery',
      description: 'Agile implementation with continuous communication and transparent progress tracking.'
    },
    {
      number: '04',
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Optimization & Growth',
      description: 'Ongoing support, performance analysis, and strategic recommendations for continuous improvement.'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            How We Deliver Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A structured approach ensuring quality and consistency in every engagement
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent -translate-y-1/2"></div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="relative"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="bg-white relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-white">
                      {step.icon}
                    </div>
                  </div>
                  
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.number}
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}