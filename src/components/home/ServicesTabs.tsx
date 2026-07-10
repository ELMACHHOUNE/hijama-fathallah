import { useTranslation } from "react-i18next"
import { Layers, Activity, Smile } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs"

const services = [
  { key: "wet", icon: Layers },
  { key: "dry", icon: Activity },
  { key: "sliding", icon: Smile },
] as const

export default function ServicesTabs() {
  const { t } = useTranslation()

  return (
    <section id="services" className="bg-white px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("services.title")}
          </h2>
        </div>

        <div className="mt-10 flex justify-center">
          <Tabs defaultValue="wet" className="w-full">
            <TabsList className="w-full sm:w-auto">
              {services.map(({ key }) => (
                <TabsTrigger key={key} value={key} className="flex-1 sm:flex-none">
                  {t(`services.${key}_title`)}
                </TabsTrigger>
              ))}
            </TabsList>

            {services.map(({ key, icon: Icon }) => (
              <TabsContent key={key} value={key}>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
                  <div className="mx-auto mb-4 inline-flex rounded-xl bg-teal-50 p-3 text-teal-600 ring-1 ring-teal-100">
                    <Icon size={28} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">
                    {t(`services.${key}_title`)}
                  </h3>
                  <p className="mx-auto max-w-lg text-base leading-relaxed text-slate-500">
                    {t(`services.${key}_desc`)}
                  </p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
