import { createI18n } from 'vue-i18n'
import fr from './locales/fr.json'
import mg from './locales/mg.json'

const messages = { fr, mg }

const i18n = createI18n({
  legacy: false, // Utiliser `composition API` au lieu de `Options API`
  locale: localStorage.getItem('language') || 'fr', // Langue par défaut
  fallbackLocale: 'fr', // Langue de secours
  messages
})

export default i18n
