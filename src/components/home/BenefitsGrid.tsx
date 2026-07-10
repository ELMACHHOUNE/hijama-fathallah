import { useTranslation } from "react-i18next"
import { AnimatedTestimonials } from "../../ui/animated-testimonials"

export default function BenefitsGrid() {
  const { t } = useTranslation()

  const testimonials = [
    {
      quote: t("benefits.detox_desc"),
      name: t("benefits.detox_title"),
      designation: t("benefits.title"),
      src: "/images/hijama3.png",
    },
    {
      quote: t("benefits.immune_desc"),
      name: t("benefits.immune_title"),
      designation: t("benefits.title"),
      src: "/images/hijama.webp",
    },
  ]

  return (
    <section id="benefits" className="bg-lifted px-4 py-24 sm:py-32">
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

        <AnimatedTestimonials testimonials={testimonials} autoplay />
      </div>
    </section>
  )
}
