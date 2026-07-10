import { useTranslation } from "react-i18next"
import { MessageCircle } from "lucide-react"
import { Button } from "../../ui/button"

export default function ContactCTA() {
  const { t } = useTranslation()

  const whatsappUrl = `https://wa.me/212600000000?text=${encodeURIComponent(t("contact.whatsapp_text"))}`

  return (
    <section id="contact" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 px-6 py-16 text-center shadow-xl sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_-20%,rgba(255,255,255,0.15),transparent_50%)]" />

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t("contact.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-teal-100">
              {t("contact.subtitle")}
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                variant="whatsapp"
                size="xl"
                className="bg-white text-emerald-700 shadow-lg shadow-black/20 hover:bg-teal-50 focus-visible:ring-white"
                asChild
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <MessageCircle size={22} />
                  {t("contact.cta_button")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
