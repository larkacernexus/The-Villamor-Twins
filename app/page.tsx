import Header from './components/Header'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Solutions from './components/Solutions'
import Approach from './components/Approach'
import Work from './components/Work'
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
        <Solutions />
        <Approach />
        <Work />
        <CTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}