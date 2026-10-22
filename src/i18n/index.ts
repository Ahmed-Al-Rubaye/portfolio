import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import nl from "./locales/nl.json";

nl satisfies typeof en; // check if both langs have the samekeys

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: {
      en: { translation: en },
      nl: { translation: nl }
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    supportedLngs: ["en", "nl"]
  });

  export default i18n;