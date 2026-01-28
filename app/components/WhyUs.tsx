'use client'

import { Globe, Users, Zap, Shield } from 'lucide-react'

export default function WhyUs() {
  const advantages = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Versatile Expertise",
      description: "Multiple solutions, one trusted partner. We handle diverse digital needs with comprehensive expertise."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Filipino Excellence",
      description: "World-class talent with local understanding. Exceptional quality meets cultural alignment."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Growth Partnership",
      description: "We succeed when you succeed. Long-term partnerships focused on your continuous growth."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Agile Methodology",
      description: "Adaptive approach that evolves with your business. Flexibility in execution and planning."
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16 fade-in">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Our Advantage
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Why Partner With Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're not just service providers - we're your strategic digital partners
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {advantage.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4">{advantage.title}</h3>
              <p className="text-gray-600">{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}