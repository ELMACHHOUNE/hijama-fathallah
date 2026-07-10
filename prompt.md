🎨 Design System & Thematic Style Guide
Visual Direction: Clinical, professional, clean, and deeply rooted in natural wellness. It draws inspiration from premium medical cupping sets featuring transparent glass/polycarbonate structures paired with surgical teal/emerald accents.

Color Palette Tokens:

Primary (600/700): #0d9488 / #115e59 (Teal/Emerald – representing the precision pumps and therapeutic healing).

Backgrounds: #f8fafc (Slate 50 – sterile, soft light) / #ffffff (Pure clinical white).

Text: #0f172a (Slate 900) for sharp readability.

Accents: #2dd4bf (Mint – for active interactive rings, glows, and badges).

Typography: Custom switching based on language direction. Sans-serif (Geist or Inter) for English/French, dynamically loading a premium, clean font like Tajawal or Cairo for Arabic when dir="rtl" is true.

🏗️ Folder Structure Blueprint
Ensure your src/ directory mirrors this structure exactly to isolate reusable atoms from pages and structural layouts:

Plaintext
src/
├── i18n/
│ ├── locales/
│ │ ├── ar.json # Full Arabic translation tree
│ │ ├── fr.json # Full French translation tree
│ │ └── en.json # Full English translation tree
│ └── config.ts # i18next engine + document direction auto-switcher
├── components/
│ ├── layout/
│ │ ├── Navbar.tsx # Sticky header with responsive desktop/mobile nav
│ │ └── Footer.tsx # Contact block, working hours, interactive links
│ ├── home/
│ │ ├── Hero.tsx # Aceternity-inspired premium landing hero
│ │ ├── AboutSection.tsx # Introduction to Hijama Fathallah in Casablanca
│ │ ├── BenefitsGrid.tsx # Interactive Magic UI-inspired bento cards
│ │ ├── HygieneProtocol.tsx# Trust-building section emphasizing sterilization
│ │ ├── ServicesTabs.tsx # Tabbed breakdown of dry, wet, and massage hijama
│ │ └── ContactCTA.tsx # High-conversion direct WhatsApp gateway
│ └── shared/
│ └── LangSwitcher.tsx # Shadcn dropdown wrapper for localizations
├── pages/
│ └── Home.tsx # Orchestration layer importing all home components
└── ui/ # Shadcn primitive atoms
├── button.tsx
├── card.tsx
├── tabs.tsx
└── dropdown-menu.tsx
📝 Multi-Language Localization Files (src/i18n/locales/)
ar.json (Arabic)
JSON
{
"nav": {
"about": "من نحن",
"benefits": "الفوائد",
"services": "خدماتنا",
"hygiene": "التعقيم",
"contact": "اتصل بنا"
},
"hero": {
"badge": "مركز معتمد بالدار البيضاء",
"title": "حجامة فتح الله للرعاية الصحية الطبيعية والطبية",
"subtitle": "استمتعوا بفوائد الحجامة التقليدية والطبية المتكاملة وفق أعلى معايير النظافة والتعقيم الصارمة تحت إشراف متخصصين.",
"cta": "احجز موعداً سريعاً عبر الواتساب"
},
"about": {
"title": "عن حجامة فتح الله",
"description": "نقدم خدمات حجامة احترافية في قلب مدينة الدار البيضاء. ندمج بين الطب النبوي الشريف والأساليب العلمية الحديثة، مع التركيز التام على الأدوات الطبية المعقمة ذات الاستخدام الواحد لضمان سلامتكم وراحتكم الكاملة."
},
"benefits": {
"title": "الفوائد العلاجية والوقائية",
"subtitle": "كيف تدعم الحجامة الحيوية الطبيعية لجسمك؟",
"detox_title": "تنقية الجسم من السموم",
"detox_desc": "تساعد في سحب الدم الراكد والشوائب من العضلات والأنسجة.",
"blood_title": "تنشيط الدورة الدموية",
"blood_desc": "تحفز تدفق الدم الخالي من العوائق وتخفف الضغط والالتهابات.",
"immune_title": "تقوية جهاز المناعة",
"immune_desc": "تنشط الغدد اللمفاوية وترفع من كفاءة الدفاعات الطبيعية للجسم."
},
"services": {
"title": "خدماتنا المتخصصة",
"wet_title": "الحجامة الرطبة (الدموية)",
"wet_desc": "استخراج الشوائب والدم الراكد بلطف باستخدام تشريط خفيف وسطحي للغاية.",
"dry_title": "الحجامة الجافة",
"dry_desc": "تحفيز تدفق الدم والتدليك بكؤوس الشفط دون أي تشريط، مثالية لآلام الظهر.",
"sliding_title": "الحجامة المتزلقة",
"sliding_desc": "دمج الزيوت الطبيعية مع كؤوس الشفط لتخفيف تشنجات العضلات العميقة."
},
"hygiene": {
"title": "بروتوكول السلامة والتعقيم 100%",
"subtitle": "صحتكم هي أولويتنا المطلقة",
"p1": "كؤوس طبية شفافة مخصصة للاستخدام لمرة واحدة فقط لكل مريض (تفتح أمامك).",
"p2": "أدوات ومضخات شفط طبية دقيقة يتم تعقيمها بشكل صارم قبل وبعد كل جلسة.",
"p3": "التخلص الفوري والآمن من النفايات الطبية وفق المعايير الصحية المعمول بها."
},
"contact": {
"title": "ابدأ رحلة الاستشفاء اليوم",
"subtitle": "متواجدون بمدينة الدار البيضاء، نتشرف باستقبالكم طيلة أيام الأسبوع عبر حجز مسبق.",
"cta_button": "تواصل معنا مباشرة عبر الواتساب",
"whatsapp_text": "مرحباً حجامة فتح الله، أريد استفساراً بخصوص حجز موعد لجلسة حجامة."
}
}
fr.json (French)
JSON
{
"nav": {
"about": "À Propos",
"benefits": "Bienfaits",
"services": "Services",
"hygiene": "Hygiène",
"contact": "Contact"
},
"hero": {
"badge": "Service Agréé à Casablanca",
"title": "Hijama Fathallah — Soins Thérapeutiques & Médicaux",
"subtitle": "Découvrez les bienfaits profonds de la Hijama traditionnelle et médicale, dispensée selon des protocoles d'hygiène rigoureux avec un matériel de qualité premium.",
"cta": "Prendre RDV via WhatsApp"
},
"about": {
"title": "À Propos de Hijama Fathallah",
"description": "Situé à Casablanca, notre cabinet propose des séances de Hijama professionnelles alliant médecine prophétique et approches cliniques modernes. Notre priorité absolue est votre sécurité, garantie par l'utilisation exclusive de kits de ventouses stériles à usage unique."
},
"benefits": {
"title": "Bienfaits Thérapeutiques",
"subtitle": "Comment la Hijama revitalise votre corps au quotidien",
"detox_title": "Détoxification Organique",
"detox_desc": "Aide à extraire le sang stagnant, les impuretés accumulées et les toxines musculaires.",
"blood_title": "Circulation Sanguine",
"blood_desc": "Stimule le flux vasculaire et réduit efficacement les congestions et inflammations.",
"immune_title": "Système Immunitaire",
"immune_desc": "Active les réponses lymphatiques et renforce les défenses naturelles de l'organisme."
},
"services": {
"title": "Nos Prestations Spécialisées",
"wet_title": "Hijama Humide (Cupping Thérapeutique)",
"wet_desc": "Extraction douce des toxines par micro-incisions superficielles et indolores.",
"dry_title": "Hijama Sèche",
"dry_desc": "Application des ventouses sans incision pour stimuler les flux énergétiques et soulager le dos.",
"sliding_title": "Hijama Massante (Mobile)",
"sliding_desc": "Utilisation d'huiles naturelles associées au mouvement des ventouses pour détendre les muscles."
},
"hygiene": {
"title": "Sécurité & Protocole d'Hygiène 100%",
"subtitle": "Votre santé mérite une hygiène irréprochable",
"p1": "Ventouses médicales transparentes à usage unique, déballées devant le patient.",
"p2": "Pompes d'aspiration et matériel clinique rigoureusement désinfectés à chaque séance.",
"p3": "Gestion et élimination stricte des déchets médicaux selon les normes sanitaires."
},
"contact": {
"title": "Planifiez Votre Séance Dès Aujourd'hui",
"subtitle": "Basé à Casablanca, notre cabinet vous accueille sur rendez-vous pour un accompagnement personnalisé.",
"cta_button": "Discuter sur WhatsApp",
"whatsapp_text": "Bonjour Hijama Fathallah, je souhaite planifier une séance de Hijama."
}
}
en.json (English)
JSON
{
"nav": {
"about": "About",
"benefits": "Benefits",
"services": "Services",
"hygiene": "Hygiene",
"contact": "Contact"
},
"hero": {
"badge": "Certified Center in Casablanca",
"title": "Hijama Fathallah — Premium Medical & Holistic Cupping",
"subtitle": "Experience the therapeutic power of professional and prophetic Hijama, delivered under strict clinical hygiene protocols using medical-grade equipment.",
"cta": "Book via WhatsApp Now"
},
"about": {
"title": "About Hijama Fathallah",
"description": "Based in Casablanca, we offer premium cupping therapy services blending trusted Prophetic medicine with modern physical therapy insights. We stand firmly for patient safety, utilizing 100% sterile single-use disposable kits for every treatment."
},
"benefits": {
"title": "Therapeutic Benefits",
"subtitle": "How Hijama restores balance and vitality to your body",
"detox_title": "Deep Body Detox",
"detox_desc": "Efficiently draws out stagnant blood cells, tissue debris, and toxic accumulations.",
"blood_title": "Enhanced Circulation",
"blood_desc": "Promotes smooth cardiovascular flow, relieving deep tissue congestion.",
"immune_title": "Immune Boosting",
"immune_desc": "Triggers lymphatic drainage and activates localized biological healing responses."
},
"services": {
"title": "Our Specialized Therapies",
"wet_title": "Wet Cupping (Hijama)",
"wet_desc": "Gentle extraction of impurities through micro-scratches on the surface of the skin.",
"dry_title": "Dry Cupping",
"dry_desc": "Suction-only cupping used to release tight muscles and increase systemic blood flow.",
"sliding_title": "Sliding / Massage Cupping",
"sliding_desc": "Moving cups across oiled skin to mimic deep tissue massage and break up knots."
},
"hygiene": {
"title": "100% Sterile & Safety Protocols",
"subtitle": "Your physical health is our absolute priority",
"p1": "Transparent medical-grade cups opened fresh out of single-use packs for every client.",
"p2": "High-precision mechanical suction handles and clinical surfaces deeply sterilized.",
"p3": "Immediate, safe biomedical waste disposal following international safety standards."
},
"contact": {
"title": "Begin Your Healing Journey",
"subtitle": "Located in Casablanca. Open throughout the week strictly by premium appointment booking.",
"cta_button": "Chat Directly on WhatsApp",
"whatsapp_text": "Hello Hijama Fathallah, I would like to inquire about booking a Hijama cupping session."
}
}
💻 Technical Components Core Architecture

1. src/components/layout/Navbar.tsx
   Aesthetic: Clean, minimalist sticky header using a glassmorphism blur effect (bg-white/80 backdrop-blur-md).

Functionality: Houses the brand title, localized standard anchor links scrolling smoothly down to page targets, and an absolute tracking menu handling language injection via a customized Shadcn dropdown menu item element.

2. src/components/home/Hero.tsx
   Aesthetic: Implements an Aceternity-inspired modern geometric background pattern (using custom CSS grid/radial mask properties).

Key UI Elements:

An glowing upper pill badge displaying the Casablanca location marker using the HeartPulse icon.

A bold responsive layout title scaling cleanly up to text-6xl.

A dedicated conversion layout featuring Magic UI's premium call-to-action styling. The button features a solid WhatsApp green/teal gradient shadow breakout layout (shadow-lg shadow-teal-600/20) incorporating the MessageCircle icon. It maps dynamically onto a pre-formatted target link string syntax:
[https://wa.me/212600000000?text=$](https://wa.me/212600000000?text=$){encodeURIComponent(t('contact.whatsapp_message'))}

3. src/components/home/BenefitsGrid.tsx
   Aesthetic: Uses an asymmetric bento grid style mimicking Magic UI card interfaces.

Icons Integrated: Activity (Circulation), ShieldAlert (Detox), and Sparkles (Immune).

Layout: Renders 3 clean, hovering minimalist boxes with smooth border-hover highlights (hover:border-teal-500/30 transition-all).

4. src/components/home/ServicesTabs.tsx
   Aesthetic: Utilizes a highly polished Shadcn/Radix <Tabs/> widget component wrapped in sleek, borderless containers.

Behavior: Users switch tabs seamlessly to preview Wet, Dry, or Sliding Hijama descriptions. The presentation incorporates structural line art icons (Layers, Workflow, Smile) to present the non-invasive nature of each session cleanly.

5. src/components/home/HygieneProtocol.tsx
   Aesthetic: Mimics a high-end medical equipment landing catalog section.

Visual Direction: Features a clean left-to-right presentation split layout. The text highlights a prioritized step-by-step security breakdown (p1, p2, p3 items) using a custom validation checkmark (CheckCircle2 icon in crisp medical teal).

6. src/components/home/ContactCTA.tsx
   Aesthetic: A large, immersive visual banner featuring a deep, soothing background gradient.

Goal: Drives final user conversion. It prominently repeats the main operational status loop (Casablanca, by appointment only) and places an oversized WhatsApp trigger button center-stage to capture user intent.

🛠️ Step-by-Step Prompt Instruction Set for Execution
Copy and run the following absolute baseline instructions inside your development context once dependencies are linked:

Install Base Utilities: Run npm i i18next react-i18next i18next-browser-languagedetector lucide-react.

Setup Localization System: Create src/i18n/config.ts loading the 3 localized files (ar.json, fr.json, en.json) and listening dynamically via i18n.on('languageChanged') to modify document.body.dir cleanly between rtl and ltr.

Draft the Primitive UI Elements: Install Shadcn UI component primitives for Button, DropdownMenu, and Tabs.

Implement Global Layout Shell: Stitch the global elements cleanly into src/pages/Home.tsx wrapping Hero, AboutSection, BenefitsGrid, ServicesTabs, HygieneProtocol, and ContactCTA into a unified structural scroll container.
