import { Check, Sparkles } from "lucide-react"
import { GlareCard } from "../../ui/glare-card"
import { Button } from "../../ui/button"
import { cn } from "../../lib/utils"

const plans = [
  {
    key: "basic",
    price: "150",
    features: [
      "Séance de hijama sèche",
      "Utilisation de ventouses stériles à usage unique",
      "Consultation initiale",
      "Durée: 30 minutes",
    ],
  },
  {
    key: "advanced",
    price: "300",
    features: [
      "Séance de hijama humide complète",
      "Kit médical stérile premium",
      "Consultation personnalisée approfondie",
      "Soins de relaxation inclus",
      "Durée: 60 minutes",
    ],
  },
] as const

const planLabels: Record<string, { title: string; badge: string }> = {
  basic: { title: "Hijama Basic", badge: "Session Essentielle" },
  advanced: { title: "Hijama Advanced", badge: "Session Complète" },
}

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-canvas px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              Tarifs
            </span>
          </div>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-velvet">
            Nos Forfaits
          </h2>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:items-stretch">
          {plans.map(({ key, price, features }) => {
            const isAdvanced = key === "advanced"

            return (
              <GlareCard
                key={key}
                className={cn(
                  "flex h-full flex-col p-8",
                  isAdvanced ? "bg-velvet" : "bg-white",
                )}
              >
                <div className="flex h-full flex-col">
                  <div className="mb-2 inline-flex items-center gap-2">
                    {isAdvanced && <Sparkles size={16} className="text-teal-400" />}
                    <span
                      className={cn(
                        "text-sm font-bold uppercase tracking-[0.04em]",
                        isAdvanced ? "text-teal-400" : "text-teal-600",
                      )}
                    >
                      {planLabels[key].badge}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      "text-2xl font-medium tracking-[-0.02em]",
                      isAdvanced ? "text-white" : "text-velvet",
                    )}
                  >
                    {planLabels[key].title}
                  </h3>

                  <div className="my-6">
                    <span
                      className={cn(
                        "text-5xl font-bold tracking-[-0.02em]",
                        isAdvanced ? "text-white" : "text-velvet",
                      )}
                    >
                      {price}
                    </span>
                    <span
                      className={cn(
                        "ml-1 text-lg font-[450]",
                        isAdvanced ? "text-white/60" : "text-slate-gray",
                      )}
                    >
                      DH
                    </span>
                  </div>

                  <ul className="flex-1 space-y-3">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          size={18}
                          className={cn(
                            "mt-0.5 shrink-0",
                            isAdvanced ? "text-teal-400" : "text-teal-600",
                          )}
                        />
                        <span
                          className={cn(
                            "text-sm font-[450] leading-[1.4]",
                            isAdvanced ? "text-white/70" : "text-slate-gray",
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      variant={isAdvanced ? "primary" : "outline"}
                      className="w-full"
                      asChild
                    >
                      <a
                        href="https://wa.me/212621294967"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {isAdvanced ? "Réserver maintenant" : "Choisir"}
                      </a>
                    </Button>
                  </div>
                </div>
              </GlareCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}


