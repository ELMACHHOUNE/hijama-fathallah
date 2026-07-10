import { useTranslation } from "react-i18next"

export default function AboutSection() {
  const { t } = useTranslation()

  return (
    <section id="about" className="relative overflow-hidden bg-velvet px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-teal-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-teal-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-white/5 px-5 py-2 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-teal-500" />
          <span className="text-sm font-bold uppercase tracking-[0.04em] text-teal-400">
            {t("about.title")}
          </span>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="w-32 rounded-full bg-white/10 p-2 ring-1 ring-white/20">
            <img
              src="/images/logo.png"
              alt="Hijama Fathallah"
              className="w-full rounded-full"
            />
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-lg font-[450] leading-[1.6] text-white/70">
          {t("about.description")}
        </p>

        <div className="mt-10 flex justify-center gap-3">
          <div className="h-1.5 w-1.5 rounded-full bg-teal-500" />
          <div className="h-1.5 w-1.5 rounded-full bg-teal-500/50" />
          <div className="h-1.5 w-1.5 rounded-full bg-teal-500/30" />
        </div>
      </div>
    </section>
  )
}
