import { defineStore } from 'pinia'
import * as authApi from '@/api/auth'
import { setToken, removeToken } from '@/utils/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    role: '',
    userInfo: null,
  }),
  getters: {
    // 优先看 Pinia state；若 state 没被 Pinia persist hydrate（HMR / 路由初始化时序等场景），
    // 回退到 localStorage 里 Pinia persist 的实际落盘数据，
    // 避免「明明已登录、cart 都能加载」却被当成未登录踢回 /login
    isLoggedIn: (s) => {
      if (s.token && s.role) return true
      try {
        const raw = localStorage.getItem('freshfood-auth')
        if (!raw) return false
        const parsed = JSON.parse(raw)
        return !!parsed?.token && !!parsed?.role
      } catch {
        return false
      }
    },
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
      // request.js 的拦截器从 localStorage['satoken'] 读 token 放到请求头，
      // 这里同步写一份，否则所有受保护接口都会 401 被踢回登录页
      if (data.token) setToken(data.token)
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
      if (data.token) setToken(data.token)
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
      removeToken()
    },
  },
  persist: {
    key: 'freshfood-auth',
    storage: localStorage,
  },
})