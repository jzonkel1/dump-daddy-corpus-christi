import Nav from './components/Nav'
import Hero from './components/Hero'
import Pricing from './components/Pricing'
import WhyChoose from './components/WhyChoose'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import ServiceAreas from './components/ServiceAreas'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import QuoteForm from './components/QuoteForm'
import Footer from './components/Footer'
import MobileCTA from './components/MobileCTA'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pricing />
        <WhyChoose />
        <Services />
        <HowItWorks />
        <ServiceAreas />
        <Gallery />
        <Testimonials />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
      <MobileCTA />
    </>
  )
}
