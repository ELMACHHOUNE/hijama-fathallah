import { useTranslation } from "react-i18next"
import { HoverEffect } from "../../ui/card-hover-effect"

const benefitKeys = [
  { title: "circulation_title", desc: "circulation_desc" },
  { title: "pain_title", desc: "pain_desc" },
  { title: "immune_title", desc: "immune_desc" },
  { title: "detox_title", desc: "detox_desc" },
  { title: "relax_title", desc: "relax_desc" },
  { title: "health_title", desc: "health_desc" },
] as const

export default function WellnessBenefits() {
  const { t } = useTranslation()

  const items = benefitKeys.map(({ title, desc }) => ({
    title: t(`wellness.${title}`),
    description: t(`wellness.${desc}`),
  }))

  return (
    <section className="bg-canvas px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              {t("wellness.title")}
            </span>
          </div>
          <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-velvet">
            {t("wellness.subtitle")}
          </h2>
        </div>

        <HoverEffect items={items} />
      </div>
    </section>
  )
}
