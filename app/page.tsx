import Header from './components/Header'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Services from './components/Services'
import TechStack from './components/TechStack'
import Clients from './components/Clients'
import CaseStudies from './components/CaseStudies'
import Process from './components/Process'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <TechStack />
        <Clients />
        <CaseStudies />
        <Process />
        <Team />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}