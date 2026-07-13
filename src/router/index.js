import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import userRoutes from './user'
import merchantRoutes from './merchant'

const roleHome = (role) => (role === 'MERCHANT' ? '/merchant' : '/user')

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
  if (to.meta.public) return next()
  if (!auth.isLoggedIn) return next('/login')
  const required = to.matched.find(r => r.meta?.role)?.meta?.role
  if (required && required !== auth.role) {
    return next(roleHome(auth.role))
  }
  next()
})

export default router