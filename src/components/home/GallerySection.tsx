import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: "/images/hijama3.png", alt: "Hijama cupping therapy session" },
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
    <section
      ref={container}
      className="overflow-hidden bg-slate-50 px-4 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Notre Galerie
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="gallery-item group relative overflow-hidden rounded-2xl shadow-md"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />
              <img
                src={img.src}
                alt={img.alt}
                className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 z-20 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm font-medium text-white">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
