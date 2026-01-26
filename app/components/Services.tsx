'use client'

import { Server, Users, Shield, Check, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Services() {
  const services = [
    {
      icon: <Server className="w-8 h-8" />,
      title: 'Cloud & Infrastructure',
      description: 'Scalable, secure cloud solutions with 99.9% uptime guarantee and 24/7 monitoring.',
      features: [
        'AWS/Azure/GCP Architecture',
        'Enterprise Security',
        'Disaster Recovery',
        'Performance Optimization'
      ],
      price: 'From $2,500/month',
      link: '/services#cloud'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Digital Workforce',
      description: 'Dedicated teams of top Filipino professionals for your business operations.',
      features: [
        'Executive Assistants',
        'Technical Support',
        'Digital Marketing',
        'Project Management'
      ],
      price: 'From $1,500/month',
      link: '/services#workforce'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Cybersecurity',
      description: 'Comprehensive protection against digital threats with proactive monitoring.',
      features: [
        'Security Audits',
        'Threat Detection',
        'Compliance Management',
        'Incident Response'
      ],
      price: 'From $3,000/month',
      link: '/services#security'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Our Solutions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Enterprise-Grade Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored for modern business challenges
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <div className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-300">
                  <div className="text-blue-600">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="border-t pt-6 mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-gray-900">{service.price}</span>
                    <Link 
                      href={service.link}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold group/link"
                    >
                      Explore Solutions
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}