import { defineStore } from 'pinia'
import { guides } from '#shared/guides.js'

const key = 'capescapade.favoris.v1'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ ids: [], loaded: false, temporary: false }),
  actions: {
    load() {
      try {
        const saved = JSON.parse(localStorage.getItem(key) || '[]')
        this.ids = guides.filter(item => Array.isArray(saved) && saved.includes(item.slug)).map(item => item.slug)
      } catch {
        this.temporary = true
      }
      this.loaded = true
    },
    toggle(id) {
      this.ids = this.ids.includes(id) ? this.ids.filter(saved => saved !== id) : [...this.ids, id]
      try {
        localStorage.setItem(key, JSON.stringify(this.ids))
        this.temporary = false
      } catch {
        this.temporary = true
      }
    }
  }
})
