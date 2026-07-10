import { useTranslation } from "react-i18next"
import { MessageCircle } from "lucide-react"
import { Button } from "../../ui/button"

export default function ContactCTA() {
  const { t } = useTranslation()

  const whatsappUrl = `https://wa.me/212621294967?text=${encodeURIComponent(t("contact.whatsapp_text"))}`

  return (
    <section id="contact" className="bg-canvas px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-velvet via-[#0D3D38] to-velvet px-8 py-20 text-center shadow-elevation-2 sm:px-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_-20%,rgba(255,255,255,0.08),transparent_50%)]" />

          <div className="relative">
            <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
              {t("contact.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base font-[450] leading-[1.4] text-white/60">
              {t("contact.subtitle")}
            </p>

            <div className="mt-10 flex justify-center">
              <Button variant="whatsapp" size="xl" asChild>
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
