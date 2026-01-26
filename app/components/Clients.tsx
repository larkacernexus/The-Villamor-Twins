'use client'

export default function Clients() {
  const clients = [
    { name: 'TechCorp', initials: 'TC' },
    { name: 'GlobalFin', initials: 'GF' },
    { name: 'InnovateCo', initials: 'IC' },
    { name: 'DigitalPlus', initials: 'DP' },
    { name: 'NexusTech', initials: 'NT' },
    { name: 'OmniTech', initials: 'OT' },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Trusted By
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Global Innovators
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Partnering with forward-thinking companies across industries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">{client.initials}</span>
                </div>
                <div className="font-semibold text-gray-800">{client.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}