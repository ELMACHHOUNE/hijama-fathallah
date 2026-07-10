import { useTranslation } from "react-i18next"
import { MapPin, Clock, Phone } from "lucide-react"

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-velvet px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <img src="/images/logo.png" alt="Hijama Fathallah" className="mb-4 h-10 w-auto brightness-[100]" />
            <p className="text-sm font-[450] leading-[1.4] text-[#F3F0EE]/70">
              {t("about.description")}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-[#F3F0EE]/50">
              {t("contact.subtitle")}
            </h4>
            <ul className="space-y-3 text-sm font-[450] text-[#F3F0EE]/70">
              <li className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-teal-500" />
                Casablanca, Maroc
              </li>
              <li className="flex items-center gap-2">
                <Clock size={15} className="shrink-0 text-teal-500" />
                Lundi – Samedi / 9h – 19h
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="shrink-0 text-teal-500" />
                +212 621-294967
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-[#F3F0EE]/50">
              {t("nav.services")}
            </h4>
            <ul className="space-y-3 text-sm font-[450] text-[#F3F0EE]/70">
              <li>{t("services.wet_title")}</li>
              <li>{t("services.dry_title")}</li>
              <li>{t("services.sliding_title")}</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-[#F3F0EE]/50">
              {t("nav.hygiene")}
            </h4>
            <ul className="space-y-3 text-sm font-[450] text-[#F3F0EE]/70">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                {t("hygiene.p1")}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                {t("hygiene.p2")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs font-[450] text-[#F3F0EE]/40">
          &copy; {new Date().getFullYear()} Hijama Fathallah
        </div>
      </div>
    </footer>
  )
}
