import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Menu, X } from "lucide-react"
import { cn } from "../../lib/utils"
import { LangSwitcher } from "../shared/LangSwitcher"

const navLinks = [
  { key: "about", href: "#about" },
  { key: "benefits", href: "#benefits" },
  { key: "services", href: "#services" },
  { key: "hygiene", href: "#hygiene" },
  { key: "contact", href: "#contact" },
] as const

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  const handleClick = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed top-6 left-1/2 z-50 w-full max-w-5xl -translate-x-1/2 px-4">
      <div className="flex items-center justify-between rounded-[999px] bg-white px-6 py-3 shadow-elevation-1">
        <a href="#" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="Hijama Fathallah" className="h-8 w-auto" />
          <span className="text-base font-medium tracking-[-0.03em] text-velvet">
            Hijama Fathallah
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={(e) => {
                e.preventDefault()
                handleClick(href)
              }}
              className="text-base font-medium tracking-[-0.03em] text-charcoal transition-colors hover:text-teal-600"
            >
              {t(`nav.${key}`)}
            </a>
          ))}
          <LangSwitcher />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LangSwitcher />
          <button
            onClick={() => setOpen(!open)}
            className="rounded-full p-2 text-charcoal hover:bg-canvas"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mt-2 overflow-hidden rounded-[20px] bg-white shadow-elevation-1 transition-all duration-300 md:hidden",
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={(e) => {
                e.preventDefault()
                handleClick(href)
              }}
              className="rounded-[20px] px-4 py-2 text-base font-medium tracking-[-0.03em] text-charcoal transition-colors hover:bg-canvas hover:text-teal-600"
            >
              {t(`nav.${key}`)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
