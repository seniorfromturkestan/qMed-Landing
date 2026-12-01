import { defineStore } from 'pinia'
import { translations, type Language } from '../locales/translations'

const LANG_KEY = 'qmed-lang'

function savedLang(): Language {
  try {
    const v = localStorage.getItem(LANG_KEY)
    if (v && v in translations) return v as Language
  } catch {
    /* localStorage недоступен (приватный режим) */
  }
  return 'RU'
}

export const useAppStore = defineStore('app', {
  state: () => ({
    // Мобильное меню (бургер)
    isMobileMenuOpen: false,
    // Модальное окно заявки на демо
    isDemoModalOpen: false,
    // Текущий язык интерфейса
    lang: savedLang(),
  }),

  getters: {
    t: (state) => translations[state.lang],
  },

  actions: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    },

    openDemoModal() {
      this.isDemoModalOpen = true
    },
    closeDemoModal() {
      this.isDemoModalOpen = false
    },
    toggleDemoModal() {
      this.isDemoModalOpen = !this.isDemoModalOpen
    },

    setLang(newLang: Language) {
      this.lang = newLang
      try {
        localStorage.setItem(LANG_KEY, newLang)
      } catch {
        /* выбор просто не сохранится */
      }
    },

    toggleLang() {
      const order: Language[] = ['RU', 'KZ', 'EN']
      const nextIndex = (order.indexOf(this.lang) + 1) % order.length
      this.setLang(order[nextIndex])
    },
  },
})
