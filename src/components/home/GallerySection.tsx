import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: "/images/hijama3.png", alt: "Hijama cupping therapy session" },
  { src: "/images/hijama2.jpg", alt: "Professional cupping equipment" },
  { src: "/images/hijama.webp", alt: "Traditional hijama treatment" },
]

export default function GallerySection() {
  const container = useRef<HTMLElement>(null!)

  useGSAP(() => {
    gsap.from(".gallery-item", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 60,
      scale: 0.92,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    })
  }, { scope: container })

  return (
    <section ref={container} className="bg-lifted px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              Notre Galerie
            </span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="gallery-item group relative overflow-hidden rounded-[40px] shadow-elevation-2"
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-velvet/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <img
                src={img.src}
                alt={img.alt}
                className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 z-20 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm font-medium text-white">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
