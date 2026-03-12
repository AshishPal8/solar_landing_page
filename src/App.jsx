import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SolarExplorer from './components/SolarExplorer'
import UseCases from './components/UseCases'
import WhyUs from './components/WhyUs'
import { CTA, Footer } from './components/CTAFooter'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SolarExplorer />
      <UseCases />
      <WhyUs />
      <CTA />
      <Footer />
    </div>
  )
}
