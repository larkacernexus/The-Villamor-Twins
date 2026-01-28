'use client'

import { Target, Puzzle, Rocket, Zap, TrendingUp, RefreshCw, Users, Shield } from 'lucide-react'
import { useState } from 'react'

export default function Approach() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  const steps = [
    {
      number: '01',
      icon: <Target className="w-10 h-10" />,
      title: "Discovery & Strategy",
      description: "We begin by deeply understanding your vision, challenges, and goals. This isn't just about requirements—it's about crafting a strategic digital roadmap aligned with your business ambitions.",
      subpoints: [
        "Business objective analysis",
        "Market & competitor research",
        "Strategic roadmap development",
        "Success metrics definition"
      ],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50"
    },
    {
      number: '02',
      icon: <Puzzle className="w-10 h-10" />,
      title: "Solution Architecture",
      description: "Translating strategy into tangible design. We create wireframes, prototypes, and technical blueprints that bring your vision to life with precision and creativity.",
      subpoints: [
        "User experience design",
        "Technical architecture",
        "Prototype development",
        "Feedback integration"
      ],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50"
    },
    {
      number: '03',
      icon: <Rocket className="w-10 h-10" />,
      title: "Agile Development",
      description: "Building with velocity and transparency. Our iterative sprints deliver working solutions every step of the way, keeping you involved and informed throughout.",
      subpoints: [
        "Iterative development sprints",
        "Continuous integration",
        "Real-time progress tracking",
        "Weekly demos & feedback"
      ],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50"
    },
    {
      number: '04',
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Launch & Growth",
      description: "Deployment is just the beginning. We ensure smooth launches and provide ongoing optimization to fuel your continuous growth and adaptation.",
      subpoints: [
        "Performance optimization",
        "Growth analytics",
        "Continuous improvements",
        "Strategic scaling"
      ],
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50"
    }
  ]

  const principles = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client-Centric",
      description: "Your success is our primary focus"
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Agile & Adaptive",
      description: "Flexible approach to changing needs"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Transparent Process",
      description: "Clear communication at every step"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Results-Driven",
      description: "Focus on measurable outcomes"
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-white to-blue-50/30">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 fade-in">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-700 rounded-full text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" />
            Our Proven Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            From <span className="heading-gradient">Vision</span> to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Value</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A strategic, transparent journey that transforms your ideas into impactful digital solutions
          </p>
        </div>

        {/* Process Timeline - Desktop */}
        <div className="hidden lg:block relative mb-20">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 -translate-y-1/2"></div>
          
          {/* Animated Dots */}
          <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-white border-4 border-blue-500 rounded-full -translate-y-1/2 animate-pulse"></div>
          <div className="absolute top-1/2 left-2/4 w-4 h-4 bg-white border-4 border-purple-500 rounded-full -translate-y-1/2 animate-pulse delay-300"></div>
          <div className="absolute top-1/2 left-3/4 w-4 h-4 bg-white border-4 border-green-500 rounded-full -translate-y-1/2 animate-pulse delay-700"></div>

          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="relative"
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
              >
                {/* Step Card */}
                <div className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${activeStep === index ? 'ring-2 ring-offset-2 ring-blue-500 scale-105' : ''}`}>
                  {/* Animated Border */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  <div className="relative bg-white rounded-2xl p-8">
                    {/* Number Badge */}
                    <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-r ${step.color} text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg`}>
                      {step.number}
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${step.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <div className={`bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        {step.icon}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-4 text-center">{step.title}</h3>
                    <p className="text-gray-600 mb-6 text-center">{step.description}</p>
                    
                    {/* Expandable Subpoints */}
                    <div className={`transition-all duration-300 ${activeStep === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                      <ul className="space-y-2">
                        {step.subpoints.map((point, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`}></div>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Steps - Mobile */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl shadow-lg p-8 ${step.bgColor}/20 border-l-4 border-r-4`}
              style={{ borderImage: `linear-gradient(to right, ${step.color}) 1` }}
            >
              <div className="flex items-start gap-6">
                <div className={`w-16 h-16 rounded-xl ${step.bgColor} flex items-center justify-center flex-shrink-0`}>
                  <div className={`text-2xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                    {step.number}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`bg-gradient-to-r ${step.color} p-2 rounded-lg`}>
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.subpoints.map((point, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`}></div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guiding Principles */}
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Guiding Principles</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles shape every project and partnership
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => (
              <div 
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-blue-600">
                    {principle.icon}
                  </div>
                </div>
                <h4 className="text-lg font-bold mb-2">{principle.title}</h4>
                <p className="text-gray-600 text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Box */}
        <div className="mt-16 p-8 md:p-12 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl text-center border border-white/50">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to start your digital journey?
          </h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Let's discuss how our proven process can bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary inline-flex items-center justify-center gap-2">
              <Rocket className="w-5 h-5" />
              Begin Your Project
            </button>
            <button className="btn-secondary inline-flex items-center justify-center gap-2">
              <Target className="w-5 h-5" />
              See Full Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}