import { useTranslation } from "react-i18next"
import { Activity, ShieldAlert, Sparkles } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "../../ui/card"

const benefits = [
  { key: "detox", icon: ShieldAlert },
  { key: "blood", icon: Activity },
  { key: "immune", icon: Sparkles },
] as const

export default function BenefitsGrid() {
  const { t } = useTranslation()

  return (
    <section id="benefits" className="bg-canvas px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              {t("benefits.title")}
            </span>
          </div>
          <p className="text-lg font-[450] leading-[1.4] text-slate-gray">
            {t("benefits.subtitle")}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ key, icon: Icon }) => (
            <Card
              key={key}
              className="group border-[#D1CDC7] transition-all hover:shadow-elevation-2"
            >
              <CardContent className="p-8">
                <div className="mb-5 inline-flex rounded-full bg-white p-3.5 text-teal-600 shadow-sm ring-1 ring-[#D1CDC7]">
                  <Icon size={22} />
                </div>
                <CardTitle className="mb-2">
                  {t(`benefits.${key}_title`)}
                </CardTitle>
                <CardDescription className="text-base">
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
