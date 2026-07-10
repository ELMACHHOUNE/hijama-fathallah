import { useTranslation } from "react-i18next"

export default function AboutSection() {
  const { t } = useTranslation()

  return (
    <section id="about" className="bg-canvas px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-teal-100/60 to-emerald-100/40 blur-2xl" />
              <img
                src="/images/logo.png"
                alt="Hijama Fathallah"
                className="relative w-full rounded-[40px] object-contain shadow-elevation-2"
              />
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-velvet sm:text-5xl">
              {t("about.title")}
            </h2>
            <p className="mt-6 text-base font-[450] leading-[1.4] text-slate-gray sm:text-lg">
              {t("about.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
