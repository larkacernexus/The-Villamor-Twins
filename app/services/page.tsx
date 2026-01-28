import { Code, Users, BarChart, Headphones, Zap, Shield, Globe, Target, CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ServicesPage() {
  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Digital Product Development",
      description: "Transform your ideas into powerful digital products that drive business growth and engage users.",
      features: [
        "Custom Web Applications",
        "Mobile-First Solutions",
        "Progressive Web Apps",
        "API Development & Integration",
        "Scalable Architecture",
        "Performance Optimization"
      ],
      benefits: [
        "Faster time-to-market",
        "Competitive advantage",
        "Improved user engagement",
        "Scalable growth foundation"
      ],
      process: ["Discovery", "Design", "Development", "Testing", "Launch"],
      idealFor: "Startups, Enterprises, Product Companies",
      cta: "Start Your Project",
      link: "/contact?service=development",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-500/5 to-cyan-500/5"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Digital Workforce Solutions",
      description: "Extend your team with top-tier Filipino talent that integrates seamlessly with your operations.",
      features: [
        "Virtual Assistant Teams",
        "Technical Support Specialists",
        "Digital Marketing Experts",
        "Project Management Professionals",
        "Customer Service Teams",
        "Process Automation Specialists"
      ],
      benefits: [
        "40% cost reduction",
        "24/7 operational coverage",
        "Cultural alignment",
        "Rapid team scaling"
      ],
      process: ["Assessment", "Team Design", "Recruitment", "Training", "Integration"],
      idealFor: "Growing Businesses, Remote Teams, Service Companies",
      cta: "Build Your Team",
      link: "/contact?service=workforce",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-500/5 to-pink-500/5"
    },
    {
      icon: <BarChart className="w-12 h-12" />,
      title: "Technology Transformation",
      description: "Modernize your technology stack and implement digital strategies that future-proof your business.",
      features: [
        "Digital Strategy Consulting",
        "Legacy System Modernization",
        "Cloud Migration & Optimization",
        "Process Automation",
        "Data Analytics Implementation",
        "Technology Roadmap Planning"
      ],
      benefits: [
        "Improved operational efficiency",
        "Enhanced decision-making",
        "Reduced technical debt",
        "Future-ready infrastructure"
      ],
      process: ["Audit", "Strategy", "Implementation", "Training", "Support"],
      idealFor: "Established Companies, Digital Transformation, Modernization",
      cta: "Transform Your Tech",
      link: "/contact?service=transformation",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-gradient-to-br from-orange-500/5 to-red-500/5"
    },
    {
      icon: <Headphones className="w-12 h-12" />,
      title: "Ongoing Digital Partnership",
      description: "Continuous support and optimization to ensure your digital solutions keep delivering value.",
      features: [
        "Maintenance & Support",
        "Performance Monitoring",
        "Security Updates",
        "Feature Enhancements",
        "Analytics & Reporting",
        "Strategic Consultations"
      ],
      benefits: [
        "Peace of mind",
        "Continuous improvement",
        "Proactive problem-solving",
        "Long-term value retention"
      ],
      process: ["Assessment", "Planning", "Implementation", "Review", "Optimization"],
      idealFor: "All Clients, Long-term Partnerships, Growth-focused Businesses",
      cta: "Partner With Us",
      link: "/contact?service=partnership",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-500/5 to-emerald-500/5"
    }
  ]

  const industries = [
    { name: "E-commerce & Retail", icon: "🛍️" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Finance & FinTech", icon: "💰" },
    { name: "Education", icon: "🎓" },
    { name: "Real Estate", icon: "🏠" },
    { name: "Manufacturing", icon: "🏭" },
    { name: "Professional Services", icon: "💼" },
    { name: "Startups & SMEs", icon: "🚀" }
  ]

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Comprehensive Solutions</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Digital Solutions
                </span>
                <br />
                <span className="text-gray-800">That Drive Business Growth</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                End-to-end digital partnership services designed to transform your business, 
                optimize operations, and accelerate growth in today's digital landscape.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 text-lg"
                >
                  <Zap className="w-5 h-5" />
                  Start Your Journey
                </Link>
                <Link 
                  href="/approach" 
                  className="btn-secondary inline-flex items-center justify-center gap-3 px-8 py-4 text-lg"
                >
                  <Target className="w-5 h-5" />
                  Our Approach
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-blue-600">Comprehensive</span> Services
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Tailored solutions designed to meet your specific business needs and objectives
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className={`rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent transition-all duration-300 hover:shadow-2xl ${service.bgColor}`}
                >
                  <div className="p-8 md:p-10">
                    {/* Header */}
                    <div className="flex items-start gap-6 mb-8">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center text-white flex-shrink-0`}>
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">{service.title}</h3>
                        <p className="text-gray-600">{service.description}</p>
                      </div>
                    </div>

                    {/* Features Grid */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold mb-4 text-gray-700">Key Features</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits & Process */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="text-lg font-semibold mb-4 text-gray-700">Key Benefits</h4>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="text-gray-600">{benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-4 text-gray-700">Our Process</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.process.map((step, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-white/50 rounded-full text-sm text-gray-700">
                              {step}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Ideal For & CTA */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-gray-100">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Ideal For</p>
                        <p className="font-medium text-gray-700">{service.idealFor}</p>
                      </div>
                      <Link 
                        href={service.link}
                        className={`inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full font-semibold bg-gradient-to-r ${service.color} text-white hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5`}
                      >
                        {service.cta}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Industries We <span className="text-blue-600">Transform</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We have expertise across various industries, delivering tailored solutions that drive results
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group hover:-translate-y-1"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {industry.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800">{industry.name}</h3>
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
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Let's discuss how our digital solutions can drive growth and innovation for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-3"
                >
                  <Globe className="w-5 h-5" />
                  Get Started Now
                </Link>
                <Link 
                  href="/work" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 inline-flex items-center justify-center gap-3"
                >
                  <Shield className="w-5 h-5" />
                  View Case Studies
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