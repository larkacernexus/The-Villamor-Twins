'use client'

import { Target, Puzzle, Rocket, TrendingUp, Users, RefreshCw, Shield, Zap, ArrowRight, Sparkles, CheckCircle, Clock, BarChart, Heart } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ApproachPage() {
  const [activeStep, setActiveStep] = useState<number>(0)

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
      bgColor: "bg-blue-50",
      duration: "1-2 Weeks",
      deliverables: ["Strategy Document", "Project Plan", "Success Metrics"]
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
      bgColor: "bg-purple-50",
      duration: "2-3 Weeks",
      deliverables: ["Wireframes", "Prototypes", "Technical Specifications"]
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
      bgColor: "bg-orange-50",
      duration: "4-12 Weeks",
      deliverables: ["Working Software", "Progress Reports", "Quality Assurance"]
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
      bgColor: "bg-green-50",
      duration: "Ongoing",
      deliverables: ["Live Deployment", "Analytics Dashboard", "Support Plan"]
    }
  ]

  const principles = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Client-Centric Partnership",
      description: "Your success is our primary focus. We work as an extension of your team, understanding your business inside out.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Agile & Adaptive",
      description: "Flexible approach that evolves with your needs. We pivot when necessary to ensure we're always delivering maximum value.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Transparent Process",
      clear: "Clear communication at every step. No surprises, just honest updates and collaborative decision-making.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Results-Driven",
      description: "Focus on measurable outcomes and business impact. We track KPIs that matter to your success.",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ]

  const faqs = [
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity. A typical web application takes 8-16 weeks, while complex systems may take 3-6 months. We provide detailed timelines during discovery."
    },
    {
      question: "What's your communication process?",
      answer: "Weekly progress meetings, daily standups for agile projects, real-time project management tools, and 24/7 communication channels for urgent matters."
    },
    {
      question: "Do you work with startups?",
      answer: "Yes! We specialize in helping startups build MVPs and scalable platforms. We offer flexible engagement models tailored to startup needs and budgets."
    },
    {
      question: "What makes your approach different?",
      answer: "Our combination of Filipino talent excellence, agile methodology, and long-term partnership focus sets us apart. We're not just building projects; we're building relationships."
    }
  ]

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-blue-50/30 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Our Methodology</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Our Proven Process
                </span>
                <br />
                <span className="text-gray-800">For Digital Success</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                A strategic, transparent approach that transforms your vision into impactful digital solutions. 
                We combine proven methodology with flexible execution.
              </p>
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The <span className="text-blue-600">Larkacer-Nexus</span> Journey
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From initial concept to ongoing success, our structured approach ensures quality at every step
              </p>
            </div>

            {/* Desktop Timeline */}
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
                    onMouseLeave={() => setActiveStep(0)}
                  >
                    <div className={`relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-8 ${
                      activeStep === index ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                    }`}>
                      
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                        {step.number}
                      </div>
                      
                      <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${step.bgColor} flex items-center justify-center transition-transform duration-300`}>
                        <div className={`bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                          {step.icon}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-4 text-center">{step.title}</h3>
                      <p className="text-gray-600 mb-6 text-center text-sm">{step.description}</p>
                      
                      {/* Duration & Deliverables */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="font-medium">{step.duration}</span>
                        </div>
                        
                        <div className={`transition-all duration-300 ${activeStep === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                          <div className="space-y-2">
                            <div className="text-xs font-semibold text-gray-500">Deliverables:</div>
                            {step.deliverables.map((deliverable, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                                <CheckCircle className="w-3 h-3 text-green-500" />
                                {deliverable}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Steps */}
            <div className="lg:hidden space-y-6">
              {steps.map((step, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-3xl shadow-lg p-6 border-l-4"
                  style={{ borderLeftColor: index === 0 ? '#3B82F6' : index === 1 ? '#8B5CF6' : index === 2 ? '#F59E0B' : '#10B981' }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${step.bgColor}`}>
                      <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`bg-gradient-to-r ${step.color} p-2 rounded-lg`}>
                          {step.icon}
                        </div>
                        <h3 className="text-lg font-bold">{step.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-4 text-sm">{step.description}</p>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="font-medium">{step.duration}</span>
                        </div>
                        
                        <div>
                          <div className="text-xs font-semibold text-gray-500 mb-2">Key Deliverables:</div>
                          <div className="flex flex-wrap gap-2">
                            {step.deliverables.map((deliverable, idx) => (
                              <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                                {deliverable}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guiding Principles */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-blue-600">Guiding Principles</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                These core values shape every project and partnership we undertake
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((principle, index) => (
                <div 
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
                >
                  <div className={`w-16 h-16 ${principle.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <div className={principle.color}>
                      {principle.icon}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-3">{principle.title}</h4>
                  <p className="text-gray-600">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Frequently Asked <span className="text-blue-600">Questions</span>
              </h2>
              <p className="text-gray-600">Everything you need to know about working with us</p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors duration-300"
                >
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <Heart className="w-16 h-16 mx-auto mb-6 text-white/80" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Let's discuss how our proven approach can bring your vision to life and drive tangible results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-3"
                >
                  <Rocket className="w-5 h-5" />
                  Begin Your Project
                </Link>
                <Link 
                  href="/work" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 inline-flex items-center justify-center gap-3"
                >
                  <BarChart className="w-5 h-5" />
                  View Our Work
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