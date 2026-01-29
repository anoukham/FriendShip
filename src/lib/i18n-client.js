import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files using require
const enCommon = require('../locales/en/common.json');
const laCommon = require('../locales/la/common.json');

const resources = {
  en: {
    common: enCommon
  },
  la: {
    common: laCommon
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: typeof window !== 'undefined' 
      ? localStorage.getItem('lang') || 'en'
      : 'en',
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false,
    },
    
    react: {
      useSuspense: false,
    },
  });

export default i18n;
