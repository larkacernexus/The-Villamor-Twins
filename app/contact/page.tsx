// app/contact/page.tsx
'use client'

import { 
  Mail, Phone, MapPin, Clock, MessageSquare, 
  Send, CheckCircle, Globe, Users, Zap, 
  Sparkles, Award, Shield
} from 'lucide-react'
import Link from 'next/link'
// CORRECTED IMPORTS - same as Home page
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingCTA from '../components/FloatingCTA'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'general',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const contactDetails = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Number",
      content: "+63 912 345 6789",
      description: "Mon-Fri, 9AM - 6PM PST",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Address",
      content: "hello@larkacer-nexus.com",
      description: "We reply within 24 hours",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Main Office",
      content: "Makati, Metro Manila, Philippines",
      description: "Global delivery, local presence",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      content: "Monday - Friday: 9:00 - 18:00",
      description: "Weekends by appointment",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ]

  const services = [
    { value: "general", label: "General Inquiry" },
    { value: "web", label: "Web Development" },
    { value: "mobile", label: "Mobile App Development" },
    { value: "ai", label: "AI & Machine Learning" },
    { value: "cloud", label: "Cloud Solutions" },
    { value: "consulting", label: "Tech Consulting" }
  ]

  const faqs = [
    {
      question: "What's your typical response time?",
      answer: "We aim to respond to all inquiries within 2 business hours. For urgent matters, call our hotline for immediate assistance."
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes! We offer a free 30-minute discovery call to understand your needs and propose solutions."
    },
    {
      question: "What industries do you serve?",
      answer: "We work across industries including FinTech, E-commerce, Healthcare, Education, and Enterprise Solutions."
    },
    {
      question: "What's your project minimum?",
      answer: "We handle projects of all sizes, from quick fixes to multi-year enterprise transformations."
    }
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsSubmitting(true)

  try {
    // Web3Forms submission
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'your-key-here',
        subject: `New Contact: ${formData.service} - ${formData.name}`,
        from_name: 'Larkacer-Nexus Website',
        botcheck: '', // Anti-spam field
        name: formData.name,
        email: formData.email,
        phone: formData.phone || '',
        company: formData.company || '',
        service: formData.service,
        message: formData.message
      })
    })

    const result = await response.json()

    if (result.success) {
      setSubmitSuccess(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: 'general',
        message: ''
      })
    } else {
      throw new Error(result.message || 'Submission failed')
    }
  } catch (error) {
    console.error('Error:', error)
    alert('Failed to send. Please try again or email us directly.')
  } finally {
    setIsSubmitting(false)
  }
}

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-blue-50 via-white to-emerald-50 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-full mb-6">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Get In Touch</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Let's Create
                </span>
                <br />
                <span className="text-gray-800">Something Amazing Together</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Ready to transform your digital vision into reality? Our team of Filipino tech experts 
                is here to partner with you every step of the way.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div>
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-8">
                    Connect with Our <span className="text-blue-600">Team</span>
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Whether you're ready to start a project or just want to explore possibilities, 
                    we're here to listen and help you achieve your goals.
                  </p>
                </div>

                <div className="space-y-8">
                  {contactDetails.map((detail, index) => (
                    <div key={index} className="flex items-start gap-6">
                      <div className={`w-14 h-14 ${detail.bgColor} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                        <div className={detail.color}>
                          {detail.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">{detail.title}</h3>
                        <p className="text-gray-900 font-medium mb-1">{detail.content}</p>
                        <p className="text-gray-600 text-sm">{detail.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social & Trust Signals */}
                <div className="mt-16 p-8 bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-200">
                  <div className="flex items-center gap-4 mb-6">
                    <Globe className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-800">Global Reach, Local Touch</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                      <div className="text-2xl font-bold text-blue-600">24/7</div>
                      <div className="text-sm text-gray-600">Support Available</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                      <div className="text-2xl font-bold text-purple-600">2H</div>
                      <div className="text-sm text-gray-600">Response Time</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                      <div className="text-2xl font-bold text-green-600">100%</div>
                      <div className="text-sm text-gray-600">Satisfaction</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                      <div className="text-2xl font-bold text-orange-600">50+</div>
                      <div className="text-sm text-gray-600">Happy Clients</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center">
                  <Send className="w-12 h-12 text-white" />
                </div>
                
                <div className="bg-gradient-to-b from-white to-gray-50 rounded-3xl border border-gray-200 p-8 shadow-xl relative z-10">
                  {submitSuccess ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold text-gray-800 mb-4">Message Sent Successfully!</h3>
                      <p className="text-gray-600 mb-8">
                        Thank you for reaching out. Our team will contact you within 2 hours 
                        to discuss your project.
                      </p>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold py-3 px-8 rounded-full hover:shadow-lg transition-all duration-300"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">Send us a message</h3>
                      <p className="text-gray-600 mb-8">
                        Fill out the form below and we'll get back to you promptly.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Juan Dela Cruz"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="juan@company.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="+63 912 345 6789"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Company
                            </label>
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Your Company Inc."
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Service Interest *
                          </label>
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                          >
                            {services.map((service) => (
                              <option key={service.value} value={service.value}>
                                {service.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Message *
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            placeholder="Tell us about your project, timeline, and goals..."
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-4 px-8 rounded-xl hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center justify-center gap-3">
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Sending Message...
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-3">
                              Send Message
                              <Send className="w-5 h-5" />
                            </span>
                          )}
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full mb-6">
                <MessageSquare className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-700">Common Questions</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Frequently Asked <span className="text-purple-600">Questions</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Everything you need to know about working with us
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <div className="text-purple-600">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">{faq.question}</h3>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Contact CTA */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
          <div className="container mx-auto">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Sparkles className="w-12 h-12 mb-6 text-yellow-300" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Need Immediate Assistance?
                  </h2>
                  <p className="text-xl text-blue-100 mb-8">
                    For urgent matters or to schedule a same-day consultation, 
                    use our direct contact options below.
                  </p>
                  <div className="space-y-4">
                    <a 
                      href="tel:+639123456789" 
                      className="inline-flex items-center gap-3 text-lg font-semibold hover:text-yellow-300 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      Call Now: +63 912 345 6789
                    </a>
                    <a 
                      href="mailto:urgent@larkacer-nexus.com" 
                      className="inline-flex items-center gap-3 text-lg font-semibold hover:text-yellow-300 transition-colors block"
                    >
                      <Mail className="w-5 h-5" />
                      Email: urgent@larkacer-nexus.com
                    </a>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="flex items-center gap-4 mb-6">
                    <Users className="w-8 h-8" />
                    <div>
                      <div className="font-bold text-lg">Team Ready</div>
                      <div className="text-blue-200">Cross-functional experts available</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <Shield className="w-8 h-8" />
                    <div>
                      <div className="font-bold text-lg">NDA Protected</div>
                      <div className="text-blue-200">Your ideas are safe with us</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Award className="w-8 h-8" />
                    <div>
                      <div className="font-bold text-lg">Quality Guaranteed</div>
                      <div className="text-blue-200">Industry-leading standards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Location */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Visit Our <span className="text-blue-600">Office</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Experience Filipino hospitality combined with world-class technology expertise
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* Map Placeholder */}
                <div className="lg:col-span-2 h-96 bg-gradient-to-br from-blue-500 to-purple-500 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <MapPin className="w-16 h-16 mx-auto mb-4" />
                      <div className="text-2xl font-bold mb-2">Larkacer-Nexus HQ</div>
                      <div className="text-lg">Makati, Metro Manila</div>
                      <div className="mt-4 text-blue-100">Interactive Map Integration Here</div>
                    </div>
                  </div>
                </div>

                {/* Location Details */}
                <div className="p-8 lg:p-12">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Office Details</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="font-semibold text-gray-800 mb-1">Address</div>
                      <p className="text-gray-600">
                        Unit 2501, PBCom Tower<br />
                        Ayala Avenue, Makati City<br />
                        Metro Manila 1200, Philippines
                      </p>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 mb-1">Parking & Access</div>
                      <p className="text-gray-600">
                        • Valet parking available<br />
                        • Wheelchair accessible<br />
                        • Security check-in required
                      </p>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 mb-1">Meeting Hours</div>
                      <p className="text-gray-600">
                        By appointment only<br />
                        Please schedule 24 hours in advance
                      </p>
                    </div>
                    <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-emerald-50 via-white to-blue-50">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <Zap className="w-16 h-16 mx-auto mb-6 text-blue-600" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Start Your Digital Journey Today
              </h2>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                Join 50+ successful businesses who've transformed with our expertise
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:shadow-2xl font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-3"
                >
                  <MessageSquare className="w-5 h-5" />
                  Start a Conversation
                </Link>
                <a 
                  href="tel:+639123456789" 
                  className="bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 inline-flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}