"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BRAND } from "@/lib/brand";

export type Lang = "hi" | "en";

const dictionary = {
  hi: {
    navOccasions: "कपड़े",
    navCraft: "प्रक्रिया",
    navBook: "बुकिंग",
    navLocation: "लोकेशन",
    bookCta: "फिटिंग बुक करें",
    heroTitle: "हर अवसर के लिए परफेक्ट फिट।",
    heroSub:
      "शादी, ऑफिस, त्योहार, पार्टी या रोज का लुक — सिमरिया में बेस्पोक टेलरिंग, आपके अंदाज़ के हिसाब से।",
    heroExplore: "कपड़े देखें",
    heroMaps: "Google Maps पर जाएँ",
    heroBook: "अभी फिटिंग बुक करें",
    trustMade: "मेड टू मेज़र",
    trustLocal: "सिमरिया स्टूडियो",
    trustCraft: "हाथ की कारीगरी",
    whatsappChat: "WhatsApp पर बात करें",
    materialTitle: "हमारी अटेलीयर",
    materialSub: "कैंची, टेप, मशीन, कपड़ा — असली टेलरिंग का सामान।",
    garmentsTitle: "आप क्या सिलवाना चाहेंगे?",
    garmentsSub:
      "अवसर के हिसाब से फ़िल्टर करें, फिर कपड़ा चुनें और स्टाइल देखें।",
    womenLabel: "महिला",
    menOnly: "पुरुष",
    filterAll: "सभी",
    filterWedding: "शादी",
    filterFestive: "त्योहार",
    filterOffice: "ऑफिस",
    filterParty: "पार्टी",
    filterEveryday: "रोजाना",
    madeToMeasure: "मेड टू मेज़र",
    styleThis: "इसके लिए बुक करें",
    stepsEyebrow: "ऑर्डर कैसे काम करता है",
    stepsTitle: "आपका ऑर्डर कैसे चलता है",
    stepsSub: "अनुमान नहीं — साफ़ चार चरण, शुरू से डिलीवरी तक।",
    step1Title: "कपड़ा चुनें",
    step1Text:
      "जो सिलवाना है चुनें, या पसंद के लुक की फ़ोटो शेयर करें।",
    step2Title: "डिज़ाइनर से बात करें",
    step2Text:
      "सिल्हूट, कपड़ा और काम — मुफ़्त सलाह के साथ तय करें।",
    step3Title: "अपनी माप दें",
    step3Text:
      "गारमेंट आपके शरीर के लिए कट होगा, स्टैंडर्ड साइज़ नहीं।",
    step4Title: "ट्रैक करें डिलीवरी तक",
    step4Text:
      "सिलाई, क्वालिटी चेक से लेकर डिलीवरी — हर स्टेज फॉलो करें।",
    visitEyebrow: "हमसे मिलें",
    visitTitle: "सिमरिया में मिलिए",
    visitSub:
      "माप, ट्रायल और सलाह के लिए स्टूडियो आएँ। पूरा पता नीचे है।",
    labelAddress: "पता",
    labelHours: "समय",
    labelCall: "कॉल",
    openMaps: "Google Maps खोलें",
    getDirections: "दिशा निर्देश पाएँ →",
    mapsLabel: "सिमरिया · Google Maps",
    bookEyebrow: "प्राइवेट फिटिंग",
    bookTitle: "अवसर बताइए। हम लुक बनाएँगे।",
    bookSub:
      "फिटिंग बुक करें — कैटलॉग नहीं, आपके कैलेंडर के हिसाब से प्लान।",
    bookMapsLink: "स्टूडियो लोकेशन · सिमरिया (Google Maps)",
    formName: "पूरा नाम",
    formNamePh: "आपका नाम",
    formPhone: "फ़ोन / WhatsApp",
    formOccasion: "अवसर",
    formOccasionPh: "अवसर चुनें",
    formNotes: "नोट्स",
    formNotesPh: "तारीख, रंग या लुक की पसंद",
    formSubmit: "फिटिंग का अनुरोध करें",
    formSentTitle: "अनुरोध मिल गया।",
    formSentSub: "जल्द ही आपकी फिटिंग स्लॉट कन्फर्म करेंगे।",
    formAgain: "और भेजें",
    footerTag: "सिमरिया · हर अवसर के लिए टेलरिंग",
    footerCopy: `© 2026 ${BRAND.nameHi} टेलर्स सिमरिया`,
    address: BRAND.addressHi,
    hours: BRAND.hoursHi,
    brandTag: BRAND.taglineHi,
    garments: {
      sherwani: "शेरवानी",
      suit: "सूट / ब्लेज़र",
      bandi: "बंदी / नेहरू जैकेट",
      designer: "डिज़ायनर सूट",
      dhoti: "धोती",
      shirt: "शर्ट",
    },
  },
  en: {
    navOccasions: "Garments",
    navCraft: "Process",
    navBook: "Book",
    navLocation: "Location",
    bookCta: "Book Fitting",
    heroTitle: "Perfect fit for every occasion.",
    heroSub:
      "Wedding, office, festive, party or everyday polish — bespoke men's tailoring in Simariya, shaped around how you show up.",
    heroExplore: "Browse garments",
    heroMaps: "Open in Google Maps",
    heroBook: "Book a fitting now",
    trustMade: "Made to measure",
    trustLocal: "Simariya studio",
    trustCraft: "Hand craftsmanship",
    whatsappChat: "Chat on WhatsApp",
    materialTitle: "Our atelier",
    materialSub: "Scissors, tape, machine, cloth — real tailor’s tools.",
    garmentsTitle: "What would you like stitched?",
    garmentsSub:
      "Filter by occasion, then pick a garment to see the styles we make.",
    womenLabel: "Women",
    menOnly: "Men",
    filterAll: "All",
    filterWedding: "Wedding",
    filterFestive: "Festive",
    filterOffice: "Office",
    filterParty: "Party",
    filterEveryday: "Everyday",
    madeToMeasure: "Made to measure",
    styleThis: "Book for this",
    stepsEyebrow: "How your order works",
    stepsTitle: "How your order works",
    stepsSub: "No guesswork — four clear steps from pick to delivery.",
    step1Title: "Pick your garment",
    step1Text:
      "Choose what you want stitched, or share a picture of a look you love.",
    step2Title: "Talk to a designer, free",
    step2Text:
      "Settle the silhouette, fabric and embellishments with a designer.",
    step3Title: "Share your measurements",
    step3Text: "Your garment is cut for your body, not a standard size.",
    step4Title: "Track it to your door",
    step4Text:
      "Follow every stage, from stitching and quality check to delivery.",
    visitEyebrow: "Visit us",
    visitTitle: "Meet us in Simariya",
    visitSub:
      "Come in for measurement, trial and advice. Full address below.",
    labelAddress: "Address",
    labelHours: "Hours",
    labelCall: "Call",
    openMaps: "Open Google Maps",
    getDirections: "Get directions →",
    mapsLabel: "Simariya · Google Maps",
    bookEyebrow: "Private fitting",
    bookTitle: "Tell us the occasion. We'll build the look.",
    bookSub:
      "Book a consultation — a wardrobe plan matched to your calendar.",
    bookMapsLink: "Studio location · Simariya (Google Maps)",
    formName: "Full name",
    formNamePh: "Your name",
    formPhone: "Phone / WhatsApp",
    formOccasion: "Occasion",
    formOccasionPh: "Select occasion",
    formNotes: "Notes",
    formNotesPh: "Date, colour or look preference",
    formSubmit: "Request fitting",
    formSentTitle: "Request received.",
    formSentSub: "We'll confirm your fitting slot shortly.",
    formAgain: "Send another",
    footerTag: "Simariya · Tailoring for every occasion",
    footerCopy: `© 2026 ${BRAND.nameEn} Simariya`,
    address: BRAND.addressEn,
    hours: BRAND.hoursEn,
    brandTag: BRAND.taglineEn,
    garments: {
      sherwani: "Sherwani",
      suit: "Suit / Blazer",
      bandi: "Bandi / Nehru Jacket",
      designer: "Designer Suit",
      dhoti: "Dhoti",
      shirt: "Shirt",
    },
  },
} as const;

type Dictionary = (typeof dictionary)[Lang];

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hi");

  useEffect(() => {
    const saved = window.localStorage.getItem("mans-lang");
    if (saved === "hi" || saved === "en") setLangState(saved);
  }, []);

  function setLang(next: Lang) {
    setLangState(next);
    window.localStorage.setItem("mans-lang", next);
    document.documentElement.lang = next === "hi" ? "hi" : "en";
  }

  const value = useMemo(
    () => ({ lang, setLang, t: dictionary[lang] }),
    [lang],
  );

  return (
    <LangContext.Provider value={value}>{children}</LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
