import { useTranslation } from "react-i18next"
import { ArrowRight, Layers, Activity, Smile } from "lucide-react"

const services = [
  { key: "wet", icon: Layers, img: "/images/hijama3.png" },
  { key: "dry", icon: Activity, img: "/images/hijama2.jpg" },
  { key: "sliding", icon: Smile, img: "/images/hijama.webp" },
] as const

export default function ServicesCircular() {
  const { t } = useTranslation()

  return (
    <section id="services" className="bg-lifted px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
              {t("services.title")}
            </span>
          </div>
        </div>

        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-20">
          {services.map(({ key, icon: Icon, img }) => (
            <div key={key} className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="h-[280px] w-[280px] overflow-hidden rounded-full shadow-elevation-2">
                  <img
                    src={img}
                    alt={t(`services.${key}_title`)}
                    className="h-full w-full object-cover"
                  />
                </div>

                <a
                  href="https://wa.me/212621294967"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute -bottom-2 -right-2 flex h-14 w-14 items-center justify-center rounded-full bg-white text-teal-600 shadow-elevation-2 transition-colors hover:bg-canvas"
                >
                  <ArrowRight size={20} />
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Icon size={16} className="text-teal-600" />
                <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-600">
                  {t(`services.${key}_title`)}
                </span>
              </div>

              <p className="mt-4 max-w-xs text-base font-[450] leading-[1.4] text-slate-gray">
                {t(`services.${key}_desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
