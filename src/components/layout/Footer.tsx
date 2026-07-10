import { useTranslation } from "react-i18next"
import { MapPin, Clock, Phone } from "lucide-react"

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">
              Hijama Fathallah
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              {t("about.description")}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">
              {t("contact.subtitle")}
            </h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="shrink-0 text-teal-600" />
                Casablanca, Maroc
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="shrink-0 text-teal-600" />
                Lundi – Samedi / 9h00 – 19h00
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-teal-600" />
                +212 6 00 00 00 00
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-lg font-semibold text-slate-900">
              {t("nav.hygiene")}
            </h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {t("hygiene.p1")}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {t("hygiene.p2")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Hijama Fathallah. {t("nav.about")}
        </div>
      </div>
    </footer>
  )
}
