'use client'

import { Users, Target, Globe, Heart, Award, Sparkles, ChevronRight, Linkedin, Twitter, Mail, MapPin, Phone, Clock, Zap } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
  const team = [
    {
      name: "Maria Santos",
      role: "CEO & Founder",
      bio: "20+ years in technology leadership, passionate about bridging Filipino talent with global opportunities.",
      linkedin: "#",
      twitter: "#",
      email: "maria@larkacer-nexus.com",
      image: "👩‍💼"
    },
    {
      name: "James Chen",
      role: "Chief Technology Officer",
      bio: "Full-stack expert specializing in scalable architectures and digital transformation strategies.",
      linkedin: "#",
      github: "#",
      email: "james@larkacer-nexus.com",
      image: "👨‍💻"
    },
    {
      name: "Sarah Johnson",
      role: "Head of Operations",
      bio: "Operations specialist with expertise in process optimization and team management.",
      linkedin: "#",
      twitter: "#",
      email: "sarah@larkacer-nexus.com",
      image: "👩‍💼"
    },
    {
      name: "David Park",
      role: "Security Director",
      bio: "Cybersecurity expert focused on enterprise security and compliance frameworks.",
      linkedin: "#",
      github: "#",
      email: "david@larkacer-nexus.com",
      image: "👨‍💼"
    }
  ]

  const values = [
    {
      icon: <Users className="w-10 h-10" />,
      title: "Client Partnership",
      description: "We view every engagement as a long-term partnership focused on mutual success.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: "Excellence in Execution",
      description: "We deliver work that exceeds expectations through meticulous attention to detail.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Global Perspective",
      description: "Combining Filipino talent excellence with international best practices.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Passion for Innovation",
      description: "Continuously exploring new technologies and approaches to solve challenges.",
      color: "text-red-600",
      bgColor: "bg-red-50"
    }
  ]

  const milestones = [
    { year: "2020", event: "Company Founded", description: "Started with a vision to connect Filipino talent with global opportunities" },
    { year: "2021", event: "First Major Client", description: "Delivered first enterprise-level digital transformation project" },
    { year: "2022", event: "Team Expansion", description: "Grew to 20+ specialists across multiple disciplines" },
    { year: "2023", event: "Industry Recognition", description: "Received industry awards for innovation and excellence" },
    { year: "2024", event: "Global Expansion", description: "Started serving clients across Asia-Pacific and North America" }
  ]

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Our Story</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  More Than Just
                </span>
                <br />
                <span className="text-gray-800">A Service Provider</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                We are strategic partners in digital transformation, combining world-class Filipino talent 
                with innovative approaches to drive business success.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  Our <span className="text-blue-600">Journey</span> Began with a Vision
                </h2>
                <div className="space-y-6 text-gray-600">
                  <p>
                    Larkacer-Nexus was founded on a simple yet powerful idea: to bridge the exceptional 
                    talent found in the Philippines with global digital transformation needs. We saw an 
                    opportunity to create a partnership model that goes beyond traditional outsourcing.
                  </p>
                  <p>
                    Today, we've grown into a trusted digital solutions partner, helping businesses 
                    navigate their digital journeys with confidence. Our team combines deep technical 
                    expertise with strategic business understanding.
                  </p>
                  <p>
                    What sets us apart is our commitment to partnership. We don't just build solutions; 
                    we invest in our clients' success, working as an extension of their teams to achieve 
                    remarkable results.
                  </p>
                </div>
                
                <div className="mt-10 flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">50+</div>
                    <div className="text-gray-600">Clients Served</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">150+</div>
                    <div className="text-gray-600">Projects Delivered</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">98%</div>
                    <div className="text-gray-600">Satisfaction Rate</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                {/* Placeholder for team photo - you can add real image */}
                <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl h-96 flex items-center justify-center">
                  <div className="text-white text-center p-8">
                    <Award className="w-16 h-16 mx-auto mb-6" />
                    <div className="text-2xl font-bold mb-2">Filipino Excellence</div>
                    <div className="text-lg">Meeting Global Standards</div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white">
                  <div className="text-center p-4">
                    <div className="text-2xl font-bold">5+</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-white">
                  <div className="text-center p-4">
                    <div className="text-2xl font-bold">20+</div>
                    <div className="text-sm">Team Members</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-blue-600">Core Values</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                These principles guide every decision we make and every project we undertake
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className={`w-20 h-20 ${value.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                    <div className={value.color}>
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Meet Our <span className="text-blue-600">Leadership Team</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Experienced professionals dedicated to driving your digital success
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                >
                  {/* Avatar */}
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-6xl">
                    {member.image}
                  </div>
                  
                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <div className="text-blue-600 font-medium mb-4">{member.role}</div>
                    <p className="text-gray-600 text-sm mb-6">{member.bio}</p>
                    
                    {/* Social Links */}
                    <div className="flex gap-3">
                      {member.linkedin && (
                        <a href={member.linkedin} className="w-10 h-10 bg-gray-100 hover:bg-blue-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600">
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                      {member.twitter && (
                        <a href={member.twitter} className="w-10 h-10 bg-gray-100 hover:bg-blue-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600">
                          <Twitter className="w-4 h-4" />
                        </a>
                      )}
                      <a href={`mailto:${member.email}`} className="w-10 h-10 bg-gray-100 hover:bg-blue-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600">
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-blue-600">Journey</span> So Far
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Key milestones in our growth and evolution as a digital solutions partner
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 -translate-x-1/2"></div>
              
              <div className="space-y-12 lg:space-y-0">
                {milestones.map((milestone, index) => (
                  <div 
                    key={index}
                    className={`relative lg:flex lg:items-center lg:justify-center lg:gap-16 ${
                      index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Year */}
                    <div className={`lg:w-1/2 ${
                      index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:text-left lg:pl-16'
                    }`}>
                      <div className="text-4xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                    </div>
                    
                    {/* Dot */}
                    <div className="hidden lg:block absolute left-1/2 top-1/2 w-4 h-4 bg-white border-4 border-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                    
                    {/* Event */}
                    <div className={`lg:w-1/2 ${
                      index % 2 === 0 ? 'lg:text-left lg:pl-16' : 'lg:text-right lg:pr-16'
                    }`}>
                      <div className="bg-white p-6 rounded-3xl shadow-lg">
                        <h3 className="text-xl font-bold mb-2">{milestone.event}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <Zap className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Partner with Us?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Let's combine our expertise with your vision to create something remarkable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" />
                  Contact Us
                </Link>
                <Link 
                  href="/work" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 inline-flex items-center justify-center gap-3"
                >
                  <MapPin className="w-5 h-5" />
                  Visit Our Office
                </Link>
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/20">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-blue-100">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    <span>24/7 Support Available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5" />
                    <span>Philippines • Global Reach</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5" />
                    <span>ISO Certified Processes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}