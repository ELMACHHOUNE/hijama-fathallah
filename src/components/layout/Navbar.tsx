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
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="Hijama Fathallah" className="h-9 w-auto" />
          <span className="text-xl font-bold tracking-tight text-teal-700">
            Hijama Fathallah
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={(e) => {
                e.preventDefault()
                handleClick(href)
              }}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-600"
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
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-slate-200/60 bg-white transition-all duration-300 md:hidden",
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
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-teal-600"
            >
              {t(`nav.${key}`)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
