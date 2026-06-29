import { createRouter, createWebHistory } from 'vue-router'
import { ElMessage } from 'element-plus'
import routes from './routes'

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title
    ? `${to.meta.title} - ${import.meta.env.VITE_APP_TITLE}`
    : import.meta.env.VITE_APP_TITLE

  if (to.meta.auth) {
    const hasToken = !!localStorage.getItem('satoken')
    if (!hasToken) {
      ElMessage.warning('请先登录')
      return next({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
  next()
})

export default router
