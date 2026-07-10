import { useTranslation } from "react-i18next"

const languages = [
  { code: "ar", country: "ma" },
  { code: "fr", country: "fr" },
  { code: "en", country: "us" },
] as const

export function LangSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div className="flex items-center gap-1">
      {languages.map(({ code, country }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`cursor-pointer rounded-md px-1 py-0.5 leading-none transition-opacity ${
            i18n.language === code ? "opacity-100" : "opacity-40 hover:opacity-70"
          }`}
          aria-label={code}
        >
          <img
            src={`https://flagcdn.com/24x18/${country}.png`}
            srcSet={`https://flagcdn.com/48x36/${country}.png 2x`}
            alt={code}
            className="block w-6"
          />
        </button>
      ))}
    </div>
  )
}
