import { MessageCircle } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-canvas">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/hijama-hero.png)" }}
      />

      <div className="fixed bottom-8 right-8 z-50 animate-bounce">
        <a
          href="https://wa.me/212621294967"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-whatsapp transition-colors hover:brightness-110"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </section>
  )
}
