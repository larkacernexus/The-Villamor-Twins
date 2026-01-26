'use client'

import { Linkedin, Twitter, Mail, Github } from 'lucide-react'
import Image from 'next/image'

export default function Team() {
  const teamMembers = [
    {
      name: 'Maria Santos',
      role: 'CEO & Founder',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
      social: [
        { icon: <Linkedin className="w-4 h-4" />, link: '#' },
        { icon: <Twitter className="w-4 h-4" />, link: '#' },
        { icon: <Mail className="w-4 h-4" />, link: '#' }
      ]
    },
    {
      name: 'James Chen',
      role: 'CTO',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      social: [
        { icon: <Linkedin className="w-4 h-4" />, link: '#' },
        { icon: <Github className="w-4 h-4" />, link: '#' },
        { icon: <Mail className="w-4 h-4" />, link: '#' }
      ]
    },
    {
      name: 'Sarah Johnson',
      role: 'Head of Operations',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      social: [
        { icon: <Linkedin className="w-4 h-4" />, link: '#' },
        { icon: <Twitter className="w-4 h-4" />, link: '#' },
        { icon: <Mail className="w-4 h-4" />, link: '#' }
      ]
    },
    {
      name: 'David Park',
      role: 'Security Director',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      social: [
        { icon: <Linkedin className="w-4 h-4" />, link: '#' },
        { icon: <Github className="w-4 h-4" />, link: '#' },
        { icon: <Mail className="w-4 h-4" />, link: '#' }
      ]
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Leadership
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Meet Our Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our leadership team combines decades of experience in technology and business transformation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-500 relative overflow-hidden">
                {/* Avatar placeholder - you can replace with actual images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30"
                    style={{
                      backgroundImage: `url(${member.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  ></div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                
                <div className="flex justify-center gap-3">
                  {member.social.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.link}
                      className="w-10 h-10 bg-gray-100 hover:bg-blue-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors duration-300 group-hover:scale-110"
                      aria-label={`${member.name}'s social media`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}