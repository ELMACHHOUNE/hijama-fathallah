import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import ar from "./locales/ar.json"
import fr from "./locales/fr.json"
import en from "./locales/en.json"

const resources = {
  ar: { translation: ar },
  fr: { translation: fr },
  en: { translation: en },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "ar",
    interpolation: { escapeValue: false },
  })

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr"
})

document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr"
document.documentElement.lang = i18n.language

export default i18n
