'use client'

import { Award, Shield, Globe, TrendingUp } from 'lucide-react'

export default function WhyUs() {
  const features = [
    {
      icon: <Award className="w-10 h-10" />,
      title: "Top 1% Filipino Talent",
      description: "We recruit from the Philippines' elite professionals, ensuring exceptional skill and cultural fit."
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Enterprise Security",
      description: "Bank-level security protocols and compliance with international data protection standards."
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "24/7 Global Support",
      description: "Round-the-clock support across time zones with guaranteed 15-minute response times."
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Proven ROI",
      description: "Average 40% cost savings with 3x productivity improvement for our clients."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Our Advantage
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Why Choose <span className="text-blue-600">Larkacer-Nexus</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the unique value we bring to every partnership
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}