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
    // 注册响应结构和登录不同：{ token, user: {id, username, role(1|2), ...} }
    // user.role 数字映射：1=商家 → "MERCHANT"，2=买家 → "USER"
    // 注册响应不带 shopName（商家端需要展示），从 payload 合并进来
    async register(payload) {
      const data = await authApi.register(payload)
      this.token = data.token
      this.userInfo = { ...(data.user ?? {}), ...(payload.shopName ? { shopName: payload.shopName } : {}) }
      this.role = data.user?.role === 1 ? 'MERCHANT' : 'USER'
      return this.role
    },
    async logout() {
      // API.md §4.2 ③ 单 StpLogic 体系下，USER / MERCHANT 共用 logout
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