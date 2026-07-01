import { defineStore } from 'pinia'
import * as authApi from '@/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    role: '',
    userInfo: null,
  }),
  getters: {
    isLoggedIn: (s) => !!s.token && !!s.role,
    homePath: (s) => s.role ? `/${s.role}` : '/login',
  },
  actions: {
    async login(account, password) {
      const data = await authApi.login({ account, password })
      this.token = data.token
      this.role = data.role || 'user'
      this.userInfo = data.userInfo ?? null
      return this.role
    },
    async fetchProfile() {
      try {
        this.userInfo = (await authApi.getProfile()) ?? null
      } catch { /* 静默 */ }
    },
    async logout() {
      try { await authApi.logout() } catch { /* 静默 */ }
      this.clear()
    },
    clear() {
      this.token = ''
      this.role = ''
      this.userInfo = null
    },
  },
  persist: {
    key: 'freshfood-auth',
    storage: localStorage,
  },
})
