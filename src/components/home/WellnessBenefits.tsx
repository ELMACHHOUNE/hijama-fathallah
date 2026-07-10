import { Sparkles } from "lucide-react"

const benefits = [
  "Stimule la circulation sanguine",
  "Soulage la douleur",
  "Renforce l'immunité",
  "Détoxifie le corps",
  "Relaxation et réduction du stress",
  "Améliore la santé globale",
]

export default function WellnessBenefits() {
  return (
    <section className="bg-lifted px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              Les bienfaits
            </span>
          </div>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-velvet">
            Pourquoi choisir la hijama&nbsp;?
          </h2>
        </div>

        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {benefits.map((text) => (
            <div
              key={text}
              className="flex items-center gap-4 rounded-[20px] bg-white px-6 py-5 shadow-elevation-1 transition-shadow hover:shadow-elevation-2"
            >
              <div className="flex shrink-0 items-center justify-center rounded-full bg-teal-50 p-2 text-teal-600">
                <Sparkles size={18} />
              </div>
              <p className="text-base font-[450] leading-[1.4] text-charcoal">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
