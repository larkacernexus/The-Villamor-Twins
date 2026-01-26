export default function Hero() {
  return (
    <section className="section-padding bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-gradient">
          Transform Your Business with 
          <span className="block"> Cutting-Edge IT Solutions</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Larkacer-Nexus delivers comprehensive IT services, cybersecurity, 
          and cloud solutions that drive innovation and growth for modern enterprises.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary">
            Explore Our Solutions
          </button>
          <button className="btn-secondary">
            Schedule a Demo
          </button>
        </div>
        
        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '250+', label: 'Clients Served' },
            { number: '99.9%', label: 'Uptime SLA' },
            { number: '24/7', label: 'Support' },
            { number: '15+', label: 'Years Experience' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-700 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}