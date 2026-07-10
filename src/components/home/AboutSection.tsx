import { useTranslation } from "react-i18next"

export default function AboutSection() {
  const { t } = useTranslation()

  return (
    <section id="about" className="bg-white px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 opacity-60 blur-xl" />
              <img
                src="/images/logo.png"
                alt="Hijama Fathallah"
                className="relative w-full rounded-2xl object-contain shadow-lg"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t("about.title")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-500">
              {t("about.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
