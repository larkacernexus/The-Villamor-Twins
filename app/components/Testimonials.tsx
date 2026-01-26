'use client'

import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CTO, TechScale Inc.',
      rating: 5,
      content: 'The Larkacer-Nexus team transformed our cloud infrastructure with incredible precision. Their 24/7 support gives us peace of mind.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    {
      name: 'Michael Rodriguez',
      role: 'CEO, Global Retail Co.',
      rating: 5,
      content: 'Our dedicated Filipino team handles operations seamlessly. The quality and professionalism exceed our expectations.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
    },
    {
      name: 'David Park',
      role: 'Security Director, FinTech Global',
      rating: 5,
      content: 'Exceptional cybersecurity implementation. They identified vulnerabilities our previous team missed and secured our entire network.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David'
    },
    {
      name: 'Jennifer Lee',
      role: 'Operations Director, HealthPlus',
      rating: 5,
      content: 'Cost savings of 40% while improving service quality. Larkacer-Nexus delivers exceptional value for enterprise clients.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer'
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Client Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how we're transforming operations for businesses worldwide
          </p>
        </div>

        <div className="max-w-4xl mx-auto" data-aos="fade-up">
          <div className="relative bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-xl p-8 md:p-12">
            {/* Rating */}
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Testimonial Content */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div 
                    key={index}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <blockquote className="text-2xl md:text-3xl text-center font-medium text-gray-800 mb-8 leading-relaxed">
                      "{testimonial.content}"
                    </blockquote>
                    
                    <div className="flex items-center justify-center gap-4">
                      <div 
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-0.5"
                      >
                        <div 
                          className="w-full h-full rounded-full bg-white"
                          style={{
                            backgroundImage: `url(${testimonial.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                          }}
                        ></div>
                      </div>
                      <div>
                        <div className="font-bold text-lg">{testimonial.name}</div>
                        <div className="text-blue-600">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center justify-center transition-colors duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentIndex === index 
                        ? 'bg-blue-500 w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center justify-center transition-colors duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}