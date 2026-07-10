import { useTranslation } from "react-i18next"
import { CheckCircle2 } from "lucide-react"

const steps = ["p1", "p2", "p3"] as const

export default function HygieneProtocol() {
  const { t } = useTranslation()

  return (
    <section id="hygiene" className="bg-slate-50 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("hygiene.title")}
          </h2>
          <p className="mt-3 text-lg text-slate-500">
            {t("hygiene.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
              <div className="flex aspect-v4 items-center justify-center rounded-lg bg-gradient-to-br from-teal-50 to-emerald-50 p-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-teal-200">100%</div>
                  <div className="mt-2 text-sm font-medium text-teal-600">
                    {t("hygiene.title")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            {steps.map((step) => (
              <div key={step} className="flex gap-4">
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-teal-600"
                />
                <p className="text-base leading-relaxed text-slate-600">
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
