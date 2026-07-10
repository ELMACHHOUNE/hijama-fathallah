import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import Hero from "../components/home/Hero"
import AboutSection from "../components/home/AboutSection"
import BenefitsGrid from "../components/home/BenefitsGrid"
import ServicesTabs from "../components/home/ServicesTabs"
import HygieneProtocol from "../components/home/HygieneProtocol"
import GallerySection from "../components/home/GallerySection"
import ContactCTA from "../components/home/ContactCTA"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <BenefitsGrid />
        <ServicesTabs />
        <HygieneProtocol />
        <GallerySection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}
