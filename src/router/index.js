import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import userRoutes from './user'
import merchantRoutes from './merchant'

const roleHome = (role) => (role === 'MERCHANT' ? '/merchant' : '/user')

// 从 localStorage 直接读登录态，绕开 pinia-plugin-persistedstate
// 优先读 freshfood-auth（pinia persist 的 key），
// 如果拿不到则回退到 satoken（同步写入，更可靠）
const readAuthFromStorage = () => {
  try {
    const raw = localStorage.getItem('freshfood-auth')
    if (!raw) throw new Error('no persist data')
    const parsed = JSON.parse(raw)
    if (!parsed?.token) throw new Error('no token in persist')
    return { token: parsed.token, role: parsed.role || 'USER', userInfo: parsed.userInfo ?? null }
  } catch (_e1) {
    // 回退：检查 request.js 同步写入的 satoken
    try {
      const token = localStorage.getItem('satoken')
      if (!token) return null
      return { token, role: 'USER', userInfo: null }
    } catch (_e2) {
      return null
    }
  }
}

// 应用启动时立即同步 localStorage 登录态到 Pinia store
// （必须在路由第一次导航前完成）
const bootstrapAuth = (authStore) => {
  const fromStorage = readAuthFromStorage()
  if (!fromStorage) return
  if (!authStore.token) authStore.token = fromStorage.token
  if (!authStore.role) authStore.role = fromStorage.role
  if (!authStore.userInfo && fromStorage.userInfo) authStore.userInfo = fromStorage.userInfo
  // 也确保 satoken key 有值（request.js 拦截器用）
  if (!localStorage.getItem('satoken')) localStorage.setItem('satoken', fromStorage.token)
}

const routes = [
  { path: '/login', name: 'Login', component: () => import('@/views/login/Login.vue'), meta: { public: true } },
  { path: '/register', name: 'Register', component: () => import('@/views/register/Register.vue'), meta: { public: true } },
  {
    path: '/user',
    component: () => import('@/layouts/UserLayout.vue'),
    children: userRoutes,
    meta: { role: 'USER' },
  },
  {
    path: '/merchant',
    component: () => import('@/layouts/MerchantLayout.vue'),
    children: merchantRoutes,
    meta: { role: 'MERCHANT' },
  },
  {
    path: '/',
    redirect: () => {
      const auth = useAuthStore()
      bootstrapAuth(auth)
      return auth.role ? roleHome(auth.role) : '/login'
    },
  },
  { path: '/:pathMatch(.*)*', redirect: '/login' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  bootstrapAuth(auth)
  if (to.meta.public) return next()
  if (!auth.isLoggedIn) return next('/login')
  const required = to.matched.find(r => r.meta?.role)?.meta?.role
  if (required && required !== auth.role) {
    return next(roleHome(auth.role))
  }
  next()
})

export default router
