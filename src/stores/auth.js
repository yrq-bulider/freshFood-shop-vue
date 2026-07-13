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
    // API.md §4.1：role 是 "USER" / "MERCHANT"，前端路由用小写路径
    homePath: (s) => (s.role === 'MERCHANT' ? '/merchant' : '/user'),
    isMerchant: (s) => s.role === 'MERCHANT',
  },
  actions: {
    async login(username, password) {
      const data = await authApi.login({ username, password })
      this.token = data.token
      this.role = data.role || 'USER'
      this.userInfo = data.profile ?? null
      return this.role
    },
    async logout() {
      // API.md §4.2 ③ /auth/logout（USER token）；调用失败也不阻塞本地清理
      try { await authApi.logout?.() } catch { /* 忽略 */ }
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