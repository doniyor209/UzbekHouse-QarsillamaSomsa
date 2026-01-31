import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// переводы
const resources = {
    ru: {
        translation: {
            title: "UzbekHouse & QarsillamaSomsa",
            subtitle: "Связаться с нами",
            instagram_uzbekhouse: "Instagram • UzbekHouse",
            instagram_qarsillama: "Instagram • QarsillamaSomsa",
            telegram: "Telegram канал",
            location: "Мекка - Батха Курайш",
        }
    },
    uz: {
        translation: {
            title: "UzbekHouse & QarsillamaSomsa",
            subtitle: "Biz bilan bog'laning",
            instagram_uzbekhouse: "Instagram • UzbekHouse",
            instagram_qarsillama: "Instagram • QarsillamaSomsa",
            telegram: "Telegram kanali",
            location: "Makka - Bat'ha Quraysh",
        }
    },
    en: {
        translation: {
            title: "UzbekHouse & QarsillamaSomsa",
            subtitle: "Contact us",
            instagram_uzbekhouse: "Instagram • UzbekHouse",
            instagram_qarsillama: "Instagram • QarsillamaSomsa",
            telegram: "Telegram channel",
            location: "Mecca - Batha Quraysh",
        }
    }
};

i18n
    .use(LanguageDetector)               // автоматически определяет язык браузера
    .use(initReactI18next)               // передаёт i18n в react-i18next
    .init({
        resources,
        fallbackLng: "ru",                 // язык по умолчанию, если ничего не определилось
        interpolation: {
            escapeValue: false               // React уже экранирует
        },
        detection: {
            order: ["localStorage", "navigator"],
            caches: ["localStorage"]
        }
    });

export default i18n;