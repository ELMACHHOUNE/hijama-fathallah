import { useTranslation } from "react-i18next"
import { Activity, ShieldAlert, Sparkles } from "lucide-react"
import { Card, CardContent, CardDescription, CardTitle } from "../../ui/card"

const benefits = [
  { key: "detox", icon: ShieldAlert },
  { key: "blood", icon: Activity },
  { key: "immune", icon: Sparkles },
] as const

export default function BenefitsGrid() {
  const { t } = useTranslation()

  return (
    <section id="benefits" className="bg-slate-50 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("benefits.title")}
          </h2>
          <p className="mt-3 text-lg text-slate-500">
            {t("benefits.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ key, icon: Icon }) => (
            <Card
              key={key}
              className="group border-slate-200 transition-all hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex rounded-xl bg-teal-50 p-3 text-teal-600 ring-1 ring-teal-100">
                  <Icon size={24} />
                </div>
                <CardTitle className="mb-2">
                  {t(`benefits.${key}_title`)}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {t(`benefits.${key}_desc`)}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
