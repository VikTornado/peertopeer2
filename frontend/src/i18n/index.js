import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uk: {
    translation: {
      "welcome": "Ласкаво просимо",
    }
  },
  en: {
    translation: {
      "welcome": "Welcome",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lng') || 'uk',
    fallbackLng: 'uk',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
