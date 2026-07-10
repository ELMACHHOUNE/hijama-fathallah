import { useTranslation } from "react-i18next"
import { CheckCircle2 } from "lucide-react"

const steps = ["p1", "p2", "p3"] as const

export default function HygieneProtocol() {
  const { t } = useTranslation()

  return (
    <section id="hygiene" className="bg-canvas px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              {t("hygiene.title")}
            </span>
          </div>
          <p className="text-lg font-[450] leading-[1.4] text-slate-gray">
            {t("hygiene.subtitle")}
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex justify-center lg:justify-start">
            <div className="w-full max-w-md overflow-hidden rounded-[40px] bg-white shadow-elevation-2">
              <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-teal-50 to-emerald-50 p-8">
                <div className="text-center">
                  <div className="text-7xl font-bold text-teal-600/30">100%</div>
                  <div className="mt-2 text-sm font-medium tracking-[0.04em] text-teal-600">
                    {t("hygiene.title")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step} className="flex gap-4">
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-teal-600"
                />
                <p className="text-base font-[450] leading-[1.4] text-charcoal">
                  {t(`hygiene.${step}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
