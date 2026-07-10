import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import Hero from "../components/home/Hero"
import AboutSection from "../components/home/AboutSection"
import BenefitsGrid from "../components/home/BenefitsGrid"
import ServicesCircular from "../components/home/ServicesCircular"
import HygieneProtocol from "../components/home/HygieneProtocol"
import GallerySection from "../components/home/GallerySection"
import ContactCTA from "../components/home/ContactCTA"

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-velvet">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <BenefitsGrid />
        <ServicesCircular />
        <HygieneProtocol />
        <GallerySection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}
