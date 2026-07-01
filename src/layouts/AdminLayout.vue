<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  Odometer,
  User,
  Shop,
  Goods,
  Box,
  List,
  RefreshLeft,
  ChatDotRound,
  Picture,
  Present,
  TrendCharts,
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const menus = [
  { path: '/admin/dashboard', label: '控制台', icon: Odometer },
  { path: '/admin/users', label: '用户管理', icon: User },
  { path: '/admin/merchants', label: '商家管理', icon: Shop },
  { path: '/admin/products/audit', label: '商品审核', icon: Goods },
  { path: '/admin/products', label: '全部商品', icon: Box },
  { path: '/admin/orders', label: '订单管控', icon: List },
  { path: '/admin/refunds', label: '售后管控', icon: RefreshLeft },
  { path: '/admin/content/reviews', label: '评价管理', icon: ChatDotRound },
  { path: '/admin/content/banners', label: 'Banner 管理', icon: Picture },
  { path: '/admin/content/promotions', label: '活动管理', icon: Present },
  { path: '/admin/stats', label: '数据统计', icon: TrendCharts },
]

// 子页面（如 /admin/merchants/:id）依然高亮父级菜单
const activeMenu = computed(() => {
  const p = route.path
  const parts = p.split('/').filter(Boolean)
  if (parts.length > 2) return '/' + parts.slice(0, 2).join('/')
  return p
})

const onLogout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <h2 class="logo">管理后台</h2>
      <el-menu :default-active="activeMenu" router>
        <el-menu-item v-for="m in menus" :key="m.path" :index="m.path">
          <el-icon><component :is="m.icon" /></el-icon>
          <span>{{ m.label }}</span>
        </el-menu-item>
      </el-menu>
    </aside>
    <div class="main">
      <header class="topbar">
        <span class="title">{{ auth.userInfo?.name || '管理员' }}</span>
        <el-button text @click="onLogout">退出</el-button>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.admin-layout { display: flex; min-height: 100vh; }
.sidebar { width: 200px; background: #001529; color: #fff; }
.logo {
  padding: 16px; margin: 0; font-size: 16px; text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.sidebar :deep(.el-menu) { background: transparent; border: none; }
.sidebar :deep(.el-menu-item) { color: rgba(255, 255, 255, 0.85); font-size: 13px; }
.sidebar :deep(.el-menu-item.is-active) { background: var(--color-primary); color: #fff; }
.main { flex: 1; display: flex; flex-direction: column; background: #f5f7fa; }
.topbar {
  height: 56px; background: #fff; display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
}
.content { flex: 1; padding: 24px; overflow: auto; }
</style>
