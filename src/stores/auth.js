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
    homePath: (s) => (s.role ? `/${s.role}` : '/login'),
  },
  actions: {
    async login(username, password) {
      const data = await authApi.login({ username, password })
      this.token = data.token
      this.role = (data.role || 'USER').toLowerCase()
      this.userInfo = data.profile ?? null
      return this.role
    },
    async logout() {
      // 精简版无 logout 接口，本地清即可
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