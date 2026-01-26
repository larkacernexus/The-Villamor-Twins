'use client'

import { 
  FaAws,
  FaMicrosoft,
  FaGoogle,
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker
} from 'react-icons/fa'
import { SiMongodb } from 'react-icons/si'

export default function TechStack() {
  const technologies = [
    { icon: <FaAws className="w-10 h-10" />, name: 'AWS', color: '#FF9900' },
    { icon: <FaMicrosoft className="w-10 h-10" />, name: 'Azure', color: '#0078D4' },
    { icon: <FaGoogle className="w-10 h-10" />, name: 'GCP', color: '#4285F4' },
    { icon: <FaReact className="w-10 h-10" />, name: 'React', color: '#61DAFB' },
    { icon: <FaNodeJs className="w-10 h-10" />, name: 'Node.js', color: '#339933' },
    { icon: <SiMongodb className="w-10 h-10" />, name: 'MongoDB', color: '#47A248' },
    { icon: <FaPython className="w-10 h-10" />, name: 'Python', color: '#3776AB' },
    { icon: <FaDocker className="w-10 h-10" />, name: 'Docker', color: '#2496ED' },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Our Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Technology Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We work with the latest technologies to deliver cutting-edge solutions
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {technologies.map((tech, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 flex flex-col items-center justify-center group"
              data-aos="zoom-in"
              data-aos-delay={index * 50}
            >
              <div 
                className="mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ color: tech.color }}
              >
                {tech.icon}
              </div>
              <span className="font-semibold text-gray-800">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}